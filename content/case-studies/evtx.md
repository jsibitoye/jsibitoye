---
title: "How an EVTX parser turned true into false"
description: "A four-byte Boolean in a Windows event log exposed a one-byte parsing error. Learn how to isolate a field and check a correction against an independent reader."
topic: "Digital forensics"
weight: 10
layout: handbook
tool: timeline
flow: ["Locate the field", "Read four bytes", "Compare results"]
---

A Windows event log can survive collection intact and still tell two different stories. In EVTX, a parser for Windows event logs, I found a case where the reader could report a Boolean as false even though the stored value meant true. The discrepancy came from how much of the field the software read.

## What one byte leaves out

The Boolean occupied four bytes. The parser inspected just one. That distinction can disappear in a test suite if the only examples are zero and one.

Consider a tiny illustration. Suppose a reader treats a nonzero integer as true and the least significant byte comes first. These are constructed examples to show the effect of field width.

| Bytes in order | First byte only | All four bytes |
| --- | --- | --- |
| `00 00 00 00` | False | False |
| `01 00 00 00` | True | True |
| `00 01 00 00` | False | True |

The first two rows would give a reviewer confidence in either implementation. The third separates them. My [EVTX change](https://github.com/EricZimmerman/evtx/pull/282) reads the full field before interpreting its value.

## How the maintainer checked the result

The [maintainer’s validation](https://github.com/EricZimmerman/evtx/pull/282#issuecomment-7708371784) covered **852 logs** and identified **341 corrected values**. A second parser agreed with all 341 corrections. The change shipped in [EVTX 2026.12.0](https://github.com/EricZimmerman/evtx/releases/tag/2026.12.0).

The units matter here. Several values could come from a single log. Dividing 341 by 852 would give no reliable estimate of the percentage of affected logs.

## What to do when two exports disagree

Keep the source log unchanged. Record the two reader versions, locate the same event record and field in each export, and check that both readers decoded the same data type. Compare the underlying bytes before investigating differences in the report layout.

If an earlier review filtered records by that field, rerun the filter on the corrected export. Check which events entered or left the result set and document whether any conclusion changed. A corrected field alone says nothing about the significance of the event.

See the [digital forensics guide](/guides/digital-forensics/) for the larger evidence review process and the [original contribution record](/contributions/#evtx) for release details.
