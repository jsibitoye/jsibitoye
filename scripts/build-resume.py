#!/usr/bin/env python3
"""Build the public résumé PDF from the same records used by layouts/resume.html.

Run from any directory: python scripts/build-resume.py
Requires Python 3, PyYAML, ReportLab, and Open Sans Regular/Semibold TTFs.
Use --font-dir for another Open Sans installation and --site-url after a move.

Canonical inputs: data/career.json, data/credentials.json, data/resume.json,
config/_default/params.yaml, the About bio, and selected project front matter.
No private résumé, contact details, or evidence files are consumed. Layout
overflow fails explicitly; it never drops records or clips content to fit.
"""

from __future__ import annotations

import argparse
import json
from datetime import date
from html import escape
from pathlib import Path
from urllib.parse import urljoin, urlparse

import yaml
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph


ROOT = Path(__file__).resolve().parents[1]
INK = HexColor("#173c35")
BODY = HexColor("#263d35")
MUTED = HexColor("#526158")
RULE = HexColor("#c4cec4")
MARGIN = 40
BOTTOM = 48


def read_json(relative: str) -> dict:
    return json.loads((ROOT / relative).read_text(encoding="utf-8"))


def markdown_source(relative: str) -> tuple[dict, str]:
    source = (ROOT / relative).read_text(encoding="utf-8")
    parts = source.split("---", 2)
    if len(parts) != 3 or parts[0].strip():
        raise ValueError(f"Expected YAML front matter: {relative}")
    return yaml.safe_load(parts[1]), " ".join(parts[2].split())


def plain(value: str) -> str:
    """Use ordinary hyphens in PDF text, with XML-safe source content."""
    return escape(str(value).translate(str.maketrans({"–": "-", "—": "-", "‑": "-"})))


def human_date(value: str, full: bool = False) -> str:
    parsed = date.fromisoformat(value)
    month = parsed.strftime("%B" if full else "%b")
    return f"{month} {parsed.day}, {parsed.year}"


def linked(label: str, url: str | None) -> str:
    if not url:
        return plain(label)
    parsed = urlparse(url)
    if parsed.scheme not in {"https", "mailto"}:
        raise ValueError(f"Public résumé links must use https or mailto: {url}")
    return f'<link href="{escape(url, quote=True)}" color="#173c35"><u>{plain(label)}</u></link>'


def load_data() -> dict:
    settings = read_json("data/resume.json")
    profile = yaml.safe_load((ROOT / "config/_default/params.yaml").read_text(encoding="utf-8"))
    career = read_json("data/career.json")
    credential_data = read_json("data/credentials.json")
    credentials = list(credential_data["primary"])
    if settings.get("include_additional_certifications"):
        credentials += credential_data.get("additional", [])
    _, bio = markdown_source("content/experience.md")
    projects = []
    for slug in settings["projects"]:
        project, _ = markdown_source(f"content/projects/{slug}/index.md")
        projects.append({**project, "slug": slug})
    return {"settings": settings, "profile": profile, "career": career,
            "credentials": credentials, "bio": bio, "projects": projects}


class ResumePage:
    def __init__(self, output: Path, profile: dict):
        self.width, self.height = letter
        self.pdf = canvas.Canvas(str(output), pagesize=letter, pageCompression=1,
                                 invariant=1, lang="en-US")
        self.pdf.setTitle(f"{profile['name']} | Public résumé")
        self.pdf.setAuthor(profile["name"])
        self.pdf.setSubject("Experience, selected projects, certifications, and education")
        self.styles = {
            "body": self.style("body", 10.1, 13.5, BODY),
            "intro": self.style("intro", 10.2, 14, BODY),
            "title": self.style("title", 10.3, 13.4, INK, "ResumeSemibold"),
            "meta": self.style("meta", 9.1, 12, MUTED),
            "cert": self.style("cert", 9.8, 12.5, INK, "ResumeSemibold"),
            "small": self.style("small", 9, 11.5, MUTED),
        }

    @staticmethod
    def style(name, size, leading, color, font="ResumeRegular"):
        return ParagraphStyle(name, fontName=font, fontSize=size, leading=leading,
                              textColor=color, alignment=TA_LEFT, splitLongWords=False,
                              allowWidows=0, allowOrphans=0)

    def paragraph(self, text: str, x: float, y: float, width: float,
                  style: str = "body", after: float = 0) -> float:
        item = Paragraph(text, self.styles[style])
        _, height = item.wrap(width, self.height)
        if y - height < BOTTOM:
            raise ValueError(f"Résumé exceeds one page near: {text[:90]}")
        item.drawOn(self.pdf, x, y - height)
        return y - height - after

    def heading(self, text: str, x: float, y: float, width: float) -> float:
        self.pdf.setStrokeColor(RULE)
        self.pdf.setLineWidth(0.65)
        self.pdf.line(x, y, x + width, y)
        self.pdf.setFillColor(INK)
        self.pdf.setFont("ResumeSemibold", 10.4)
        self.pdf.drawString(x, y - 18, text.upper())
        return y - 29


def build(output: Path, font_dir: Path, site_url: str | None = None) -> None:
    data = load_data()
    settings, profile, career = data["settings"], data["profile"], data["career"]
    site_url = (site_url or settings["site_url"]).rstrip("/") + "/"
    if urlparse(site_url).scheme != "https":
        raise ValueError("--site-url must be an absolute public HTTPS URL")
    for name, filename in [("ResumeRegular", "OpenSans-Regular.ttf"),
                           ("ResumeSemibold", "OpenSans-Semibold.ttf")]:
        font_path = font_dir / filename
        if not font_path.is_file():
            raise FileNotFoundError(f"Missing embedded font: {font_path}. Set --font-dir.")
        pdfmetrics.registerFont(TTFont(name, str(font_path)))
    pdfmetrics.registerFontFamily("ResumeRegular", normal="ResumeRegular", bold="ResumeSemibold")
    output.parent.mkdir(parents=True, exist_ok=True)
    page = ResumePage(output, profile)
    pdf = page.pdf
    full_width = page.width - 2 * MARGIN
    y = page.height - MARGIN

    pdf.setFillColor(INK)
    pdf.setFont("ResumeSemibold", 26)
    pdf.drawString(MARGIN, y - 26, profile["name"])
    y -= 40
    y = page.paragraph(plain(settings["subtitle"]), MARGIN, y, full_width, "title", 9)
    contacts = " · ".join([
        plain(profile["location"]),
        linked(profile["email"], f"mailto:{profile['email']}"),
        linked("LinkedIn", profile["linkedin"]),
        linked("GitHub", profile["github"]),
    ])
    y = page.paragraph(contacts, MARGIN, y, full_width, "meta", 14)
    y = page.paragraph(plain(data["bio"]), MARGIN, y, full_width, "intro", 20)
    top = y
    left_width, gap = 310, 28
    right_x = MARGIN + left_width + gap
    right_width = full_width - left_width - gap

    y = page.heading("Selected experience", MARGIN, top, left_width)
    for role in career["experience"][:settings["experience_count"]]:
        y = page.paragraph(plain(role["role"]), MARGIN, y, left_width, "title", 1)
        meta = f"{plain(role['company'])} · {plain(role['period'])}"
        if role.get("context"):
            meta += f"<br/>{plain(role['context'])}"
        y = page.paragraph(meta, MARGIN, y, left_width, "meta", 3)
        for contribution in role.get("contributions", []):
            y = page.paragraph(plain(contribution), MARGIN, y, left_width, "body")
        y -= 11

    y = page.heading("Selected projects", MARGIN, y - 3, left_width)
    for project in data["projects"]:
        url = urljoin(site_url, f"projects/{project['slug']}/")
        y = page.paragraph(linked(project["title"], url), MARGIN, y, left_width, "title", 1)
        y = page.paragraph(plain(project["stage"]), MARGIN, y, left_width, "meta", 3)
        y = page.paragraph(plain(project["summary"]), MARGIN, y, left_width, "body", 11)

    right_y = page.heading("Certifications", right_x, top, right_width)
    for cert in data["credentials"]:
        right_y = page.paragraph(linked(cert["title"], cert.get("url")), right_x,
                                 right_y, right_width, "cert", 2)
        meta = (f"{plain(cert['issuer'])}<br/>"
                f"Issued {human_date(cert['issued'])}<br/>"
                f"Expires {human_date(cert['expires'])}")
        right_y = page.paragraph(meta, right_x, right_y, right_width, "small", 11)

    right_y = page.heading("Education", right_x, right_y - 3, right_width)
    for education in career["education"]:
        right_y = page.paragraph(plain(education["qualification"]), right_x, right_y,
                                 right_width, "cert", 2)
        meta = f"{plain(education['institution'])} · {plain(education['period'])}"
        right_y = page.paragraph(meta, right_x, right_y, right_width, "small", 11)

    pdf.setStrokeColor(RULE)
    pdf.setLineWidth(0.65)
    pdf.line(MARGIN, 34, page.width - MARGIN, 34)
    pdf.setFillColor(MUTED)
    pdf.setFont("ResumeRegular", 8.5)
    pdf.drawString(MARGIN, 21, f"Updated {human_date(settings['updated'], full=True)}")
    footer_label = "Online résumé and project details"
    footer_width = pdfmetrics.stringWidth(footer_label, "ResumeRegular", 8.5)
    footer_x = page.width - MARGIN - footer_width
    pdf.drawString(footer_x, 21, footer_label)
    pdf.linkURL(urljoin(site_url, "resume/"), (footer_x, 19, page.width - MARGIN, 31), relative=0)
    pdf.showPage()
    pdf.save()
    print(f"Saved {output} (1 page; lowest content at {min(y, right_y):.1f} pt)")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path,
                        default=ROOT / "static/downloads/josh-ibitoye-resume.pdf")
    parser.add_argument("--font-dir", type=Path,
                        default=Path("/usr/share/fonts/truetype/open-sans"))
    parser.add_argument("--site-url", help="Absolute public HTTPS origin for portfolio links")
    args = parser.parse_args()
    build(args.output.resolve(), args.font_dir, args.site_url)


if __name__ == "__main__":
    main()
