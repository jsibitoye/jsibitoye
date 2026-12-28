---
title: "Detection engineering with Sigma event correlation"
description: "Translate an audit question into a Sigma correlation and test event order, grouping and time windows using a fictional approval workflow."
weight: 60
topic: "Detection engineering"
tool: timeline
layout: handbook
flow: ["Define events", "Group records", "Check order", "Review evidence"]
---

Detection engineering turns a question about system behavior into a repeatable check against recorded events. Sigma provides a way to describe those events and their relationships. A useful rule begins with an unambiguous statement of what an analyst needs to see.

For a fictional document workflow, the audit team wants to review a document that was **edited and then approved within ten minutes**. This might be routine work. The purpose of the check is to assemble the relevant records for review.

## Decide what belongs together

Consider this sample from a test environment. Times use the same clock and date.

| Time | Document | Event |
| --- | --- | --- |
| 10:01 | Blue | Edited |
| 10:04 | Green | Approved |
| 10:06 | Blue | Approved |
| 10:08 | Green | Edited |

The Blue document qualifies. The Green document has both event types, but its approval preceded the edit. Grouping by the person who touched the document could also give the wrong result if one employee edited a draft and a colleague approved it.

In the [Sigma correlation specification](https://sigmahq.io/sigma-specification/specification/sigma-correlation-rules-specification.html), an ordered temporal correlation uses a list of rules, a grouping key and a time span. For this exercise the rules represent edits and approvals in that order. The key is a stable document identifier, and the window is ten minutes. If document identifiers are unique only within a workspace, include that workspace in the key.

## Write the expected answer before running the test

A test should identify the matching records. A count of one looks correct even if the system selected Green instead of Blue. Keep the identifiers of the two expected source events with the test data.

Introduce one change per additional example. Move the Blue approval to 10:12. In another copy, keep the original times but assign the approval to a different document. Both should leave the review queue empty. To compare sequences in the [incident timeline tool](/tools/timeline/), give each row the same date and offset. For example, enter `2025-01-01T10:01:00Z | Blue edited` for the first event. The tool orders records. You decide which pairs meet the rule.

## Check the system that executes the rule

Different query engines support different time and grouping semantics. Verify how the target handles a pair that crosses a clock boundary, such as 10:58 and 11:02, before relying on the result. Record any limitation next to the rule.

My [pySigma case study](/case-studies/pysigma/) shows why I also test an otherwise valid sequence with an earlier event present. A reviewer needs confidence that the matching records survive ordinary variation in the surrounding history.
