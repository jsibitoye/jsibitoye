---
title: "Keeping long Windows Registry values intact in Regipy"
description: "How an opt-in full-value export helps forensic reviewers distinguish Registry entries that look identical in a shortened report."
topic: "Digital forensics"
weight: 40
layout: handbook
tool: timeline
flow: ["Read the hive", "Retain full values", "Compare both readers"]
---

Two Windows Registry values look identical in a report. Would you treat the second as a duplicate? Before making that call, I want to know whether the report contains the complete data. A shortened value can hide the only characters that distinguish one entry from another.

## How a preview can hide a difference

Consider two fictional configuration labels retrieved during a recursive read of a Registry hive. A hive is a file that holds a collection of Registry keys and values. A recursive read includes the keys beneath the starting location.

| Abbreviated preview | Full example value |
| --- | --- |
| `OfficePrinter/West/…` | `OfficePrinter/West/Queue-A` |
| `OfficePrinter/West/…` | `OfficePrinter/West/Queue-B` |

Here the visible prefix tells a reader which office the entries concern. It cannot answer whether the queues are the same. The example uses short labels to illustrate the problem and does not represent Regipy’s actual truncation threshold.

## Giving investigators a choice

I added an option to export complete values during recursive Registry reads. The option covers Regipy’s Python and Rust-backed paths. A reviewer can choose a concise view for an initial pass and request complete values when the investigation depends on the contents.

I submitted the [original patch](https://github.com/mkorman90/regipy/pull/364). The maintainer rebased it, retained [my authorship](https://github.com/mkorman90/regipy/commit/357a96cb53c496d09fb4cbd17e50d8506d64fd7d) and verified **141 parity tests** in the [merged work](https://github.com/mkorman90/regipy/pull/368). The change shipped in [Regipy 6.6.0](https://github.com/mkorman90/regipy/releases/tag/6.6.0).

## How I would check an export

Use a known test hive with two values that share a long prefix and differ at the end. Keep a short value as a control. Run both readers with the same options and compare each output against the known inputs by key path, value name and type. Check the ending characters as well as the length. Two implementations can agree and still omit the same data.

Retain the original hive separately. Full values can expose details that a summary conceals, so restrict access to the complete export and share only the relevant excerpt in a report.

See the [digital forensics guide](/guides/digital-forensics/) for more on comparing source material with derived records.
