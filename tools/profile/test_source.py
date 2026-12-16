"""Offline tests for the profile's public GitHub snapshot."""

from datetime import date
import json
import os
import unittest
from unittest.mock import patch
from urllib.parse import parse_qs, urlsplit

from source import QUERIES, _search, collect, validate


def row(n, repo, author, merged=None):
    url = f"https://github.com/{repo}/pull/{n}"
    return dict(id=n, html_url=url, repository_url="https://api.github.com/repos/" + repo,
                user={"login": author}, state="closed" if merged else "open",
                pull_request={"html_url": url, "merged_at": merged})


def fixture():
    return {
        "merged": [row(1, "example/project", "jsibitoye", "2025-01-01T00:00:00Z")],
        "reviewed": [row(2, "example/project", "other")],
        "microsoft": [row(3, "AzureAD/demo", "jsibitoye")],
    }


def page(rows, number=1):
    return dict(items=rows[(number-1)*100:number*100], total_count=len(rows), incomplete_results=False)


class SearchTests(unittest.TestCase):
    def test_scopes_and_visibility(self):
        for key, change in [
            ("merged", {"user": {"login": "other"}}),
            ("merged", {"state": "open"}),
            ("merged", {"pull_request": {"html_url": fixture()["merged"][0]["html_url"], "merged_at": None}}),
            ("reviewed", {"repository": {"private": True}}),
            ("reviewed", {"visibility": "internal"}),
            ("reviewed", {"id": 1}),
            ("reviewed", {"user": {"login": "jsibitoye"}}),
            ("reviewed", {"repository_url": "https://api.github.com/repos/example/another"}),
            ("reviewed", {"html_url": "https://github.com.example/project/pull/2"}),
            ("reviewed", row(2, "jsibitoye/local", "other")),
            ("microsoft", {"state": "closed"}),
            ("microsoft", row(3, "example/project", "jsibitoye")),
        ]:
            data = fixture()
            data[key][0].update(change)
            with self.subTest(key=key, change=change), self.assertRaises(ValueError):
                validate(data)
        data = fixture()
        data["reviewed"].append(dict(data["reviewed"][0], id=4))
        with self.assertRaises(ValueError):
            validate(data)
        data = fixture()
        data["microsoft"] = []
        self.assertEqual(validate(data), data)

    def test_shard_and_paginate(self):
        def fetch(query, number):
            if " created:" not in query:
                rows = range(1001)
            elif query.endswith("created:2024-01-01..2024-01-01"):
                rows = range(1000)
            else:
                self.assertTrue(query.endswith("created:2024-01-02..2024-01-02"))
                rows = [1000]
            return page(list(rows), number)
        start, end = date(2024, 1, 1), date(2024, 1, 2)
        self.assertEqual(_search(fetch, "test", start, end), list(range(1001)))
        with self.assertRaises(ValueError):
            _search(fetch, "test", start, start)

    def test_reject_partial_and_drifting_results(self):
        rows = list(range(101))
        today = date.today()
        for bad in [dict(incomplete_results=True), dict(total_count=100), dict(items=[])]:
            def broken(query, number):
                return page(rows, number) | (bad if number == 2 else {})
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                _search(broken, "test", today, today)

    @patch.dict(os.environ, GH_TOKEN="test")
    @patch("source.time.sleep")
    @patch("source.HTTPSConnection")
    def test_live_interface_without_network(self, connection, sleep):
        api = connection.return_value
        response = api.getresponse.return_value
        response.status = 200
        response.read.side_effect = [json.dumps(page(v)) for v in fixture().values()]
        self.assertEqual(collect(), fixture())
        self.assertEqual(sleep.call_count, 2)
        connection.assert_called_with("api.github.com", timeout=25)
        for call, query in zip(api.request.call_args_list, QUERIES.values(), strict=True):
            method, url = call.args
            self.assertEqual((method, urlsplit(url).path), ("GET", "/search/issues"))
            self.assertEqual(parse_qs(urlsplit(url).query), {
                "q": [query], "sort": ["created"], "order": ["asc"], "page": ["1"], "per_page": ["100"]})
            self.assertIn("is:public", query)
        for code in (301, 403, 429, 503):
            response.status = code
            with self.assertRaises(RuntimeError):
                collect()


if __name__ == "__main__":
    unittest.main()
