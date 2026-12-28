---
title: "How pySigma missed a valid login sequence"
description: "A success before a failed login could hide a later valid match. A three-event example shows how to test ordered correlation in pySigma."
topic: "Detection engineering"
weight: 20
layout: handbook
tool: timeline
flow: ["Read the events", "Find a failure", "Find a later success"]
---

Can adding one ordinary event to the start of a log make a valid detection disappear? In the ordered matching behavior I corrected in pySigma, the answer was yes. A successful login at the beginning of the record could obscure a failure followed by a second success.

## A three-event test

Consider a rule that looks for a failed sign-in followed by a successful sign-in for the same account within five minutes. The times and the window below are illustrative. All three events belong to one account.

| Time | Event | Role in the match |
| --- | --- | --- |
| 09:00 | Success | Too early to follow the failure |
| 09:01 | Failure | Starts a possible match |
| 09:02 | Success | Completes the match |

If you compare only the first appearance of each event type, the success comes first. That observation is accurate, but it answers the wrong question. The rule asks whether **any qualifying failure has a later success**. The last two rows satisfy it.

## Change one thing at a time

Begin with the last two rows and confirm the rule matches. Put the first row back. A correct matcher should still find the same pair. Next, remove the last row. A success followed only by a failure should fail this ordered test.

Now start again from the matching pair. Change the account on the success or move it beyond the example’s five-minute window. These controls help separate an ordering issue from an error in grouping or timing. Keep the original input order and record the expected outcome before running each example.

## What changed in pySigma

I corrected ordered event matching and added **23 regression and control cases** in [pySigma pull request 686](https://github.com/SigmaHQ/pySigma/pull/686). The change shipped in [version 2.4.1](https://github.com/SigmaHQ/pySigma/releases/tag/v2.4.1). The short exercise above illustrates the principle behind that work.

A matching sequence still needs interpretation. A user who mistypes a password and then enters it correctly may produce exactly this pattern. The change helps the software recognize the sequence the rule describes. An analyst still has to decide what that sequence means in context.

Continue with the [Sigma detection guide](/guides/sigma-detection/) or compare event times in the [incident timeline tool](/tools/timeline/).
