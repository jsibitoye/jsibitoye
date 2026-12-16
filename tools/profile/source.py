"""Collect complete public PR sets from GitHub Search, or fail the refresh."""

from datetime import date, datetime, timedelta, timezone
from http.client import HTTPSConnection
import json
import os
import re
import time
from urllib.parse import urlencode

QUERIES = {
    "merged": "is:pr is:public is:merged author:jsibitoye",
    "reviewed": "is:pr is:public reviewed-by:jsibitoye -author:jsibitoye -user:jsibitoye",
    "microsoft": "is:pr is:public is:open author:jsibitoye org:microsoft org:AzureAD",
}
PR_URL = re.compile(r"https://github\.com/([A-Za-z0-9-]+)/([A-Za-z0-9_.-]+)/pull/([1-9][0-9]*)")


def validate(data):
    """Check a live or offline snapshot. Each set counts one PR, not one event."""
    if not isinstance(data, dict) or data.keys() != QUERIES.keys():
        raise ValueError("Expected the three public GitHub searches")
    ids, urls = set(), set()
    for kind, rows in data.items():
        if not isinstance(rows, list):
            raise ValueError("Expected a list of PRs")
        for item in rows:
            match = PR_URL.fullmatch(item["html_url"])
            if not match or match[2] in {".", ".."}:
                raise ValueError("Invalid GitHub pull request URL")
            owner, repo, number = match.groups()
            pr = item["pull_request"]
            if (item["repository_url"] != f"https://api.github.com/repos/{owner}/{repo}"
                    or pr["html_url"] != match[0] or item.get("number", int(number)) != int(number)):
                raise ValueError("Mismatched pull request identity")
            # Search normally exposes only repository_url. Always query is:public.
            for record in (item, item.get("repository") or {}):
                if record.get("private", False) is not False or record.get("visibility", "public") != "public":
                    raise ValueError("Non-public result")
            author = item["user"]["login"].lower()
            state, merged = item["state"], pr["merged_at"]
            if not author or state not in {"open", "closed"}:
                raise ValueError("Invalid author or PR state")
            if merged is not None:
                if state != "closed" or not isinstance(merged, str) or not merged.endswith("Z"):
                    raise ValueError("Invalid merge state")
                datetime.fromisoformat(merged)
            if kind == "reviewed":
                if "jsibitoye" in (author, owner.lower()):
                    raise ValueError("Self-review in external reviews")
            elif author != "jsibitoye":
                raise ValueError("Unexpected author")
            if kind == "merged" and not merged:
                raise ValueError("Unmerged PR in merged results")
            if kind == "microsoft" and (owner.lower() not in {"microsoft", "azuread"} or state != "open"):
                raise ValueError("Unexpected organization or closed Microsoft PR")
            key, url = item["id"], match[0].lower()
            if type(key) is not int or key < 1 or key in ids or url in urls:
                raise ValueError("Invalid or duplicate PR in search results")
            ids.add(key)
            urls.add(url)
    return data


def _search(fetch, query, start, end):
    """Split inclusive date windows to respect GitHub's 1,000-result limit."""
    first = fetch(query, 1)
    count = first["total_count"]
    if type(count) is not int or count < 0 or first["incomplete_results"] is not False:
        raise ValueError("Incomplete GitHub search")
    if not isinstance(first["items"], list) or len(first["items"]) != min(count, 100):
        raise ValueError("Invalid first search page")
    if count > 1000:
        if start >= end:
            raise ValueError("Search exceeded the limit for one day")
        middle = start + (end - start) // 2
        rows = []
        for lo, hi in ((start, middle), (middle + timedelta(days=1), end)):
            base = query.partition(" created:")[0]
            rows.extend(_search(fetch, f"{base} created:{lo}..{hi}", lo, hi))
    else:
        rows = list(first["items"])
        for page in range(2, (count + 99) // 100 + 1):
            part = fetch(query, page)
            if (part["incomplete_results"] is not False or part["total_count"] != count
                    or len(part["items"]) != min(count - len(rows), 100)):
                raise ValueError("GitHub search was partial or changed during pagination")
            rows.extend(part["items"])
    if len(rows) != count:
        raise ValueError("GitHub search total and returned PRs disagree")
    return rows


def collect():
    token = os.environ["GH_TOKEN"]
    if not token.strip():
        raise ValueError("Missing GitHub token")
    last = None

    def fetch(query, page):
        nonlocal last
        # Stay below 30 authenticated searches per minute. On HTTP errors,
        # including rate limits, leave the prior counts for the next run.
        if last is not None:
            time.sleep(max(0, 2.1 - (time.monotonic() - last)))
        last = time.monotonic()
        params = urlencode({"q": query, "per_page": 100, "page": page, "sort": "created", "order": "asc"})
        conn = HTTPSConnection("api.github.com", timeout=25)
        try:
            conn.request("GET", "/search/issues?" + params, headers={
                "Accept": "application/vnd.github+json",
                "Authorization": "Bearer " + token,
                "User-Agent": "jsibitoye-profile",
                "X-GitHub-Api-Version": "2026-03-10",
            })
            response = conn.getresponse()
            if response.status != 200:
                raise RuntimeError(f"GitHub Search returned HTTP {response.status}")
            return json.load(response)
        finally:
            conn.close()

    today = datetime.now(timezone.utc).date()
    return validate({k: _search(fetch, q, date(2008, 1, 1), today) for k, q in QUERIES.items()})
