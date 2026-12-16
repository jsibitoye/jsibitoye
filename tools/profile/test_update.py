"""Integration tests exercise the real templates with synthetic search changes."""
import json
import unittest
from itertools import count

from update import (FILES, HOME, MERGES, REVIEWS, ROOT, ROW, WORK, listed, produce, section)


class UpdateTests(unittest.TestCase):
    def setUp(self):
        self.files = {k: (ROOT / k).read_text(encoding="utf-8") for k in FILES}
        self.evidence = json.loads((ROOT / "tools/profile/evidence.json").read_text(encoding="utf-8"))
        self.ids = count(100)
        self.data = {"merged": [], "reviewed": [], "microsoft": []}
        c, r = self.files[MERGES], self.files[REVIEWS]
        merged = {s.lower() for s in self.evidence["security"]}
        merged |= listed(section(c, "## My repositories", "## Early collaborations"))
        merged |= listed(c.split("## Early collaborations")[1])
        reviewed = {f"{m[2]}#{m[3]}".lower() for m in ROW.finditer(r)}
        reviewed |= listed(section(r, "<!-- recent-reviews -->", "<!-- /recent-reviews -->"))
        for kind, refs in (("merged", merged), ("reviewed", reviewed)):
            for ref in sorted(refs):
                self.add(kind, ref)
        self.add("microsoft", "microsoft/example#1")
        self.add("microsoft", "AzureAD/example#2")
        self.base = self.render()

    def add(self, kind, ref):
        repo, number = ref.split("#")
        url = f"https://github.com/{repo}/pull/{number}"
        merged = kind == "merged"
        self.data[kind].append({
            "id": next(self.ids), "html_url": url, "repository_url": f"https://api.github.com/repos/{repo}",
            "state": "closed" if merged else "open", "user": {"login": "other" if kind == "reviewed" else "jsibitoye"},
            "pull_request": {"html_url": url, "merged_at": "2026-01-01T00:00:00Z" if merged else None},
            "title": "UNTRUSTED_TITLE", "body": "UNTRUSTED_BODY",
        })

    def render(self, files=None):
        output = produce(files or self.files, self.data, self.evidence)
        self.assertEqual(output, produce(output, self.data, self.evidence))
        self.assertNotIn("UNTRUSTED_", "".join(output.values()))
        return output

    def test_merge_and_close(self):
        self.data["microsoft"].pop()
        result = self.render(self.base)
        self.assertIn("1 open PR across 1 Microsoft project", result[HOME])
        self.assertEqual(self.base["profile/merges.svg"], result["profile/merges.svg"])
        self.data["microsoft"].clear()
        self.add("merged", "microsoft/example#1")
        self.add("merged", "jsibitoye/example#5")
        result = self.render(result)
        self.assertIn("no open Microsoft PRs", result[HOME])
        self.assertIn("microsoft/example #1", result[MERGES])
        self.assertNotIn("AzureAD/example #2", result[MERGES])
        m = len(self.data["merged"])
        own = sum("/jsibitoye/" in r["html_url"] for r in self.data["merged"])
        self.assertIn(f"{m} public pull requests merged, {m-own} in external repositories and {own} in my own",
                      result[HOME])
        for suffix in ("", "-compact"):
            self.assertIn(f"<title>{m} PRs merged</title>", result[f"profile/merges{suffix}.svg"])

    def test_review_and_evidence_are_separate(self):
        self.add("reviewed", "example/other#3")
        self.add("reviewed", "example/other#4")
        result = self.render(self.base)
        v = len(self.data["reviewed"])
        repos = len({r["repository_url"].lower() for r in self.data["reviewed"]})
        acknowledgments = result[REVIEWS].count("[Author update](")
        self.assertIn(f"{v} pull requests reviewed across {repos} repositories", result[HOME])
        self.assertIn(f"{acknowledgments} reviews that prompted changes", result[HOME])
        self.assertIn("example/other #3", result[REVIEWS])
        result[REVIEWS] = result[REVIEWS].replace("<!-- recent-reviews -->",
            "- [#3 · Example](https://github.com/example/other/pull/3#pullrequestreview-45) · "
            "[Author update](https://github.com/example/other/pull/3#issuecomment-46)\n\n<!-- recent-reviews -->")
        final = self.render(result)
        self.assertNotIn("[example/other #3]", final[REVIEWS])
        self.assertIn(f"{acknowledgments+1} reviews that prompted changes", final[HOME])
        self.assertEqual(final["profile/reviews.svg"], result["profile/reviews.svg"])

    def test_new_citation_count(self):
        n = self.evidence["researchgate_citations"] + 1
        self.evidence["researchgate_citations"] = n
        out = self.render()
        self.assertIn(f"{n}+ citations", out[WORK])
        self.assertIn(f"{n}+ citations", out[HOME])
        self.assertIn(f"{n}+ Citations", out["profile/citations-compact.svg"])

    def test_missing_history_or_changed_template(self):
        for key in ("merged", "reviewed"):
            row = self.data[key].pop()
            with self.assertRaises(ValueError):
                self.render(self.base)
            self.data[key].append(row)
        self.files[REVIEWS] = self.files[REVIEWS].replace("<!-- recent-reviews -->", "")
        with self.assertRaises(ValueError):
            self.render()
