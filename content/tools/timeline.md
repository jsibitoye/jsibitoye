---
layout: handbook
title: Incident response timeline visualizer
description: Put events with different time zone offsets in chronological order, compare elapsed time and identify records that need a closer look.
topic: Incident response
weight: 60
---

## Three clocks, one sequence

Each line pairs an offset-aware time with an invented event label. The first alert in the example uses 6 PM on December 31 at UTC−06:00. That is midnight on January 1 in UTC. The delivery event at 1:00:03 AM at UTC+01:00 arrived three seconds later. Review started at eight seconds, five seconds after delivery.

Use a vertical bar to separate each timestamp from its label, as in `2025-01-01T00:00:08Z | Review started`. Keep the offset or the Z suffix so the order is unambiguous.

## What ordering can establish

Sorting reconciles offsets. It cannot correct a drifting clock, prove that two records belong to the same incident or show that the earlier event caused the later one. Check the meaning of each timestamp, preserve original records and record clock uncertainty separately.

Try the [forensic timestamp converter](/tools/timestamp/) for numeric values or see [how pySigma handled an ordered sequence](/case-studies/pysigma/).
