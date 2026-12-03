#!/usr/bin/env python3
"""Check the generated site without fetching external URLs or running a browser."""

from __future__ import annotations

import argparse
import hashlib
import re
import sys
from collections import Counter
from dataclasses import dataclass
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree


# Remove this guard only when the domain has been reacquired and connected.
UNOWNED_DOMAINS = {"jsibitoye.com", "www.jsibitoye.com"}
EXCLUDED_PATHS = ("authors/admin/avatar.png", "events/ieee_2026_conference/", "docs/archive/")
PRIVATE_DOCUMENT_PATHS = {
    "downloads/josh-ibitoye-resume.pdf",
    "uploads/resume.pdf",
    "uploads/ecc-dfe-certificate.pdf",
    "media/recognition/nita-award-original.pdf",
}
# These fingerprints keep removed personal PDFs blocked even after a rename.
PRIVATE_DOCUMENT_HASHES = {
    "ac4a9826c4845f405f4d506cc15e03479e4823f8b1b907c49b0a0cec7c4aaf11",
    "3c37090cc5922109a3b3dc8b15966aed24a63cbefb6eed2ffedab07ab0c700e7",
    "333416782082ae538d159eb5ba5bcdaa1540a4d392dac2a9f9ebef49098e274b",
    "182cd151c644d4ad68c031411f636b369e6dc6687e11ae228e08cfffd34b5fef",
    "58f5b1e5ec3be656d15fe16e68792a2a747c4312c92f26bf9b2b1bb3884b321f",
}
CSS_URL = re.compile(r"url\(\s*(?:\"([^\"]*)\"|'([^']*)'|([^\s)]*))\s*\)", re.I)
SOCIAL_IMAGE_META = {"og:image", "twitter:image"}
INVALID_PERCENT_ESCAPE = re.compile(r"%(?![0-9a-fA-F]{2})")
RAW_URL_CONTROL = re.compile(r"[\x00-\x20\x7f\\]")
DECODED_PATH_CONTROL = re.compile(r"[\x00-\x1f\x7f\\]")


@dataclass
class Node:
    tag: str
    attrs: dict[str, str | None]
    line: int


class Document(HTMLParser):
    def __init__(self, path: Path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.nodes: list[Node] = []
        self.feed(path.read_text(encoding="utf-8"))
        self.ids = {node.attrs["id"] for node in self.nodes if node.attrs.get("id")}

    def handle_starttag(self, tag, attrs):
        self.nodes.append(Node(tag, dict(attrs), self.getpos()[0]))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)


class SiteCheck:
    def __init__(self, root: Path):
        self.root = root.resolve()
        self.documents = {path: Document(path) for path in sorted(self.root.rglob("*.html"))}
        self.errors: list[str] = []
        self.links_checked = 0
        self.hosts = {"integrity.invalid"}
        for document in self.documents.values():
            for node in document.nodes:
                if node.tag == "link" and "canonical" in (node.attrs.get("rel") or "").split():
                    try:
                        self.hosts.add(urlsplit(node.attrs.get("href") or "").netloc.lower())
                    except ValueError:
                        # check_url reports the malformed canonical with its source line.
                        pass

    def fail(self, path: Path, line: int, message: str):
        self.errors.append(f"{path.relative_to(self.root.parent)}:{line}: {message}")

    def file_url(self, path: Path):
        route = "/" + path.relative_to(self.root).as_posix()
        if route.endswith("/index.html"):
            route = route[:-10]
        return "https://integrity.invalid" + route

    def check_url(self, source: Path, line: int, value: str, base_url: str | None = None):
        value = value.strip()
        if not value:
            return
        try:
            raw = urlsplit(value)
            if raw.scheme in {"http", "https"} and not raw.netloc:
                self.fail(source, line, f"HTTP URL lacks a hostname: {value!r}")
                return
            url = urlsplit(urljoin(base_url or self.file_url(source), value))
            # urlsplit parses an authority without validating its port until read.
            _ = url.port
        except ValueError:
            self.fail(source, line, f"malformed URL: {value!r}")
            return
        if url.scheme not in {"http", "https"} or url.netloc.lower() not in self.hosts:
            return
        decoded_path = unquote(url.path)
        if RAW_URL_CONTROL.search(value) or INVALID_PERCENT_ESCAPE.search(value) or DECODED_PATH_CONTROL.search(decoded_path):
            self.fail(source, line, f"malformed local URL: {value!r}")
            return
        target = (self.root / decoded_path.lstrip("/")).resolve()
        if not target.is_relative_to(self.root):
            self.fail(source, line, f"local URL escapes the published directory: {value}")
            return
        if target.is_dir():
            target /= "index.html"
        self.links_checked += 1
        if not target.is_file():
            self.fail(source, line, f"missing local target: {value}")
            return
        fragment = unquote(url.fragment).split(":~:text=", 1)[0]
        if fragment and target.suffix.lower() == ".html":
            document = self.documents.get(target)
            if document and fragment not in document.ids:
                self.fail(source, line, f"missing HTML fragment: {value}")
        elif fragment and target.suffix.lower() == ".svg":
            try:
                ids = {node.get("id") for node in ElementTree.parse(target).iter()}
                if fragment not in ids:
                    self.fail(source, line, f"missing SVG fragment: {value}")
            except ElementTree.ParseError as error:
                self.fail(target, error.position[0], "invalid linked SVG")

    def check_css(self, source: Path, text: str, first_line: int = 1, base_url: str | None = None):
        # Preserve comment line breaks so diagnostics retain their source position.
        text = re.sub(r"/\*.*?\*/", lambda match: "\n" * match.group().count("\n"), text, flags=re.S)
        for match in CSS_URL.finditer(text):
            value = next(group for group in match.groups() if group is not None)
            line = first_line + text[:match.start()].count("\n")
            self.check_url(source, line, value, base_url)

    def check_document(self, document: Document):
        path = document.path
        for tag in ("main", "h1", "title"):
            matches = [node for node in document.nodes if node.tag == tag]
            if len(matches) != 1:
                self.fail(path, matches[0].line if matches else 1, f"expected one {tag}; found {len(matches)}")
        ids = Counter(node.attrs["id"] for node in document.nodes if node.attrs.get("id"))
        for identifier, count in ids.items():
            if count > 1:
                line = next(node.line for node in document.nodes if node.attrs.get("id") == identifier)
                self.fail(path, line, f"duplicate id: {identifier}")
        base = next((node.attrs.get("href") for node in document.nodes if node.tag == "base"), None)
        try:
            base_url = urljoin(self.file_url(path), base) if base else self.file_url(path)
        except ValueError:
            base_url = self.file_url(path)
        for node in document.nodes:
            attrs = node.attrs
            if node.tag == "img" and "alt" not in attrs:
                self.fail(path, node.line, f"image lacks alt attribute: {attrs.get('src', '')}")
            if node.tag == "a" and (attrs.get("target") or "").lower() == "_blank":
                if "noopener" not in (attrs.get("rel") or "").lower().split():
                    self.fail(path, node.line, f"new-tab link lacks rel=noopener: {attrs.get('href', '')}")
            if node.tag == "link" and "canonical" in (attrs.get("rel") or "").split():
                try:
                    hostname = urlsplit(attrs.get("href") or "").hostname
                except ValueError:
                    hostname = None
                if hostname in UNOWNED_DOMAINS:
                    self.fail(path, node.line, "canonical points to the unowned domain")
            if node.tag == "meta":
                name = (attrs.get("property") or attrs.get("name") or "").lower()
                if name in SOCIAL_IMAGE_META:
                    image_url = (attrs.get("content") or "").strip()
                    if image_url:
                        self.check_url(path, node.line, image_url, base_url)
                    else:
                        self.fail(path, node.line, f"{name} metadata has no image URL")
            for attribute in ("href", "src", "poster"):
                if attrs.get(attribute):
                    self.check_url(path, node.line, attrs[attribute], base_url)
            if attrs.get("srcset") and not attrs["srcset"].lstrip().startswith("data:"):
                for candidate in attrs["srcset"].split(","):
                    parts = candidate.strip().split()
                    if parts:
                        self.check_url(path, node.line, parts[0], base_url)
            if attrs.get("style"):
                self.check_css(path, attrs["style"], node.line, base_url)

    def check_excluded_files(self):
        for path in self.root.rglob("*"):
            if not path.is_file():
                continue
            relative = path.relative_to(self.root).as_posix()
            if any(relative.startswith(rule) if rule.endswith("/") else relative == rule for rule in EXCLUDED_PATHS):
                self.fail(path, 1, "excluded legacy content was published")
            if relative.lower() in PRIVATE_DOCUMENT_PATHS:
                self.fail(path, 1, "private document path was published")
            if path.suffix.lower() == ".pdf" and hashlib.sha256(path.read_bytes()).hexdigest() in PRIVATE_DOCUMENT_HASHES:
                self.fail(path, 1, "private document content was published")

    def run(self):
        if not self.documents:
            self.fail(self.root, 1, "no built HTML files found; run pnpm build first")
        for document in self.documents.values():
            self.check_document(document)
        for path in self.root.rglob("*.css"):
            self.check_css(path, path.read_text(encoding="utf-8"))
        self.check_excluded_files()
        if self.errors:
            print("Site integrity check failed:", file=sys.stderr)
            for error in self.errors:
                print(f"  {error}", file=sys.stderr)
            return 1
        print(f"Site integrity passed: {len(self.documents)} HTML pages, {self.links_checked} local references, CSS assets, and publication guards.")
        return 0


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", nargs="?", type=Path, default=Path(__file__).resolve().parents[1] / "public")
    sys.exit(SiteCheck(parser.parse_args().directory).run())
