"""Exercise the profile's original vector cards and future count widths."""

import hashlib
import re
import unittest
from pathlib import Path
from xml.etree import ElementTree as ET

from counters import render

PROFILE = Path(__file__).resolve().parents[2] / "profile"
# Reference paths from the original desktop and compact cards, respectively.
REFERENCES = {
    "merges": (29, " PRs merged",
               "3f6056d500932ab914c18dfd4cf23bec83dea5b0e8c6a28608ccfa134b15e95f",
               "b650de6b280250c80cd959ae70d436c17af0dbb5e9a57b3b18d3e0f73c9c3d6f"),
    "reviews": (74, " PRs reviewed",
                "4cf8a0354493d33275f0a46a501ef602ab27647c495735c08bf5943ba8f1948a",
                "768c764a1e81d719e18bf3a88d3f7dfae2a492fbfc6898a55e66e2cae20787c9"),
    "citations": (250, "+ Citations",
                  "47b9df693bb7e1c3b854985ccdebca5ec5ca69de06059ba270cfbe82cf1a27cd",
                  "43ec4c1d03a3d89df53609c2aabe40905078e0a249900b36b7748e51ab41f796"),
}


def number(svg):
    return ET.fromstring(svg).find("{*}path[@fill='#0b223a']").get("d")


class CounterTests(unittest.TestCase):
    def test_round_trip(self):
        for name, (value, suffix, desktop, compact) in REFERENCES.items():
            for variant, expected in [("", desktop), ("-compact", compact)]:
                card = PROFILE / (name + variant + ".svg")
                source = card.read_text(encoding="utf-8")
                current = int(re.match(r"\d+", ET.fromstring(source).get("aria-label"))[0])
                self.assertEqual(render(source, current), source)
                reference = render(source, value)
                self.assertEqual(hashlib.sha256(number(reference).encode()).hexdigest(), expected)
                for new in (0, 9, 100, 300, 1234, 567890, 4444444, 9999999):
                    with self.subTest(card=card.name, value=new):
                        updated = render(source, new)
                        root = ET.fromstring(updated)
                        self.assertEqual(root.get("aria-label"), f"{new}{suffix}")
                        self.assertEqual(root.findtext("{*}title"), f"{new}{suffix}")
                        self.assertEqual(render(updated, new), updated)
                        self.assertEqual(render(updated, current), source)
                        self.assertNotEqual(number(updated), number(reference))

                        # All quadratic control points must stay inside the number area.
                        left, right, bottom = (10, 95, 41) if variant else (62, 224, 38)
                        for op, args in re.findall(r"([MVHLQ])([-0-9. ]+)", number(updated)):
                            for i, point in enumerate(map(float, args.split())):
                                if op == "V" or i % 2:
                                    self.assertTrue(14 <= point <= bottom)
                                else:
                                    self.assertTrue(left <= point <= right)

    def test_invalid_values(self):
        source = (PROFILE / "merges.svg").read_text(encoding="utf-8")
        for value in (-1, True, 1.5, None, "42", 10_000_000):
            with self.subTest(value=value), self.assertRaises(ValueError):
                render(source, value)

    def test_template_drift(self):
        source = (PROFILE / "reviews.svg").read_text(encoding="utf-8")
        for changed in (source[:-8], source.replace("260", "259", 1),
                        source.replace("<title>", "<title>0"),
                        source.replace("reviewed", "opened"),
                        source.replace(number(source), "M1 1H3Z"),
                        source.replace('fill="#0b223a"', 'fill="#abcdff"')):
            with self.assertRaises(ValueError):
                render(changed, 80)


if __name__ == "__main__":
    unittest.main()
