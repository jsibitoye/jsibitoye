---
title: "Digital forensics with Windows event logs"
description: "Reconstruct a defensible event timeline by preserving source values, checking parser output and distinguishing event time from collection time."
weight: 50
topic: "Digital forensics"
tool: timestamp
layout: handbook
flow: ["Source record", "Parsed value", "Time comparison", "Finding"]
---

Digital forensics uses recorded evidence to reconstruct what happened and explain the limits of that reconstruction. Windows event logs are useful because they preserve structured records. Every step between a stored record and a sentence in an incident report introduces a choice about interpretation.

## Which event came first?

Suppose an application records a request at **14:00:02 UTC**. A workstation records an action at **09:00:01 with a UTC−05:00 offset** on the same date. Both records reach a central service at 14:00:07 UTC.

After conversion, the workstation time reads 14:00:01 UTC, one second before the application time. If each source clock could be off by two seconds, the possible intervals overlap. The displayed order alone cannot establish which action preceded the other.

Preserve the original time, offset, source clock information and collection time. A common transaction identifier or a documented sequence within one system may help resolve the order. In the [timestamp converter](/tools/timestamp/), select ISO 8601 and try `2025-01-01T09:00:01-05:00`. The tool can normalize a format, but it cannot recover missing clock information.

## Check the interpretation before reporting it

My [EVTX correction](/case-studies/evtx/) involved a parser that read only one byte of a four-byte Boolean. That detail could change a displayed true value to false. A second parser provided an independent comparison during validation.

A different issue appeared in [Velociraptor’s process timeline](/case-studies/velociraptor/). An unset end time could appear as a date in year 0001. Treating that display as an actual event would create an impossible chronology. These cases call for different checks. One concerns how the tool reads the value, the other how the interface presents it.

## Leave enough information for a second reviewer

For an authorized investigation, follow the organization’s evidence handling procedure. Record the source and collection method, preserve the original, and analyze a controlled working copy. Include the parser version, selected fields, conversion rules and any discrepancies in the review notes.

For the fictional records above, a careful finding would read *Both records reached the collector in the same second. Their recorded source times differ by one second. Available clock information leaves the underlying order unresolved.*

That distinction is worth preserving even in a short handoff. The [NIST guide to integrating forensic techniques into incident response](https://csrc.nist.gov/pubs/sp/800/86/final) provides a broader framework for collection, examination, analysis and reporting.
