---
title: "Why a running process showed an end date in year 0001"
description: "A Velociraptor display fix keeps an unset process end time out of the visible forensic timeline while preserving the underlying value for review."
topic: "Endpoint investigation"
weight: 30
layout: handbook
tool: timestamp
flow: ["Inspect process state", "Check raw time", "Display known dates"]
---

Imagine sorting a table of endpoint processes by end time. The first entry appears to have stopped in year 0001. Its start date is recent and the process was still running when the system was observed. Which piece of evidence should you trust?

This was the kind of contradiction behind a display fix I co-authored in Velociraptor. The investigation starts with a distinction between an event that happened and a field that has no recorded time yet.

## A date can carry no event

A running process may already have a known start time. Its end time is still unset. Software can represent an unset time with a special value that a general-purpose date formatter can print as a perfectly readable calendar date.

In this case the resulting year-0001 timestamp made an empty field look like an observed termination. A reviewer reading the table could reasonably wonder whether the endpoint clock had failed.

| Example process state | Recorded end time | Useful display |
| --- | --- | --- |
| Running | Unset value | Blank cell |
| Finished | Known termination time | Recorded date and time |

The key decision was where to handle that special value. The corrected interface leaves the cell blank and preserves the raw value so an investigator can still examine it.

## A check for forensic timelines

When a process appears to have ended before it started, compare the process state, collection time and raw end field. Check how that specific field represents missing data. As a control, look at a completed process with a known end time in the same view.

Avoid replacing an unset time with the collection time. That substitution would invent a termination at the moment someone observed the endpoint. A blank cell alone also cannot establish that a process is still running. The process state supplies that evidence.

## How the change shipped

I submitted the [original patch](https://github.com/Velocidex/velociraptor/pull/5225) and co-authored the [merged change](https://github.com/Velocidex/velociraptor/pull/5226). The [commit records the authorship](https://github.com/Velocidex/velociraptor/commit/f00e754ba6ffce16fe5ac25a486e69c043e7a9ee), and the fix shipped in [Velociraptor v0.77.5](https://github.com/Velocidex/velociraptor/releases/tag/v0.77.5).

For the related question of whether a parser read the source correctly, see [the EVTX Boolean case](/case-studies/evtx/). Use the [timestamp converter](/tools/timestamp/) once you have established that the field contains an actual observation.
