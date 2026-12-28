---
layout: handbook
title: Forensic timestamp converter
description: Convert Unix seconds, Unix milliseconds, Windows FILETIME and ISO 8601 timestamps to a common UTC instant with up to seven fractional digits.
topic: Digital forensics
weight: 70
---

## One instant in three formats

Unix time counts from January 1, 1970 UTC. Windows FILETIME counts 100-nanosecond intervals from January 1, 1601 UTC. At midnight UTC on January 1, 2025, these three values describe the same instant.

| Format | Value |
| --- | --- |
| Unix seconds | 1735689600 |
| Unix milliseconds | 1735689600000 |
| Windows FILETIME | 133801632000000000 |

Select the source format explicitly. The number of digits alone cannot establish the unit or the epoch. The FILETIME field expects a decimal count, not a raw byte sequence.

## An instant is not always an event

Some applications use a zero or another reserved value to mean that a time was never set. A converter can produce a calendar date from such a number without establishing that an event occurred. Check the source field definition before adding a result to your timeline.

See [Microsoft’s FILETIME definition](https://learn.microsoft.com/en-us/windows/win32/api/minwinbase/ns-minwinbase-filetime) and the [Velociraptor case study on missing process times](/case-studies/velociraptor/).
