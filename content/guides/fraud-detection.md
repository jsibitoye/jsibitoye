---
title: "Machine learning for financial fraud detection"
description: "Evaluate a fraud model against real review capacity. Work through precision, recall and how a combined daily score can hide an overloaded queue."
weight: 100
topic: "Financial research"
tool: risk
layout: handbook
flow: ["Score payments", "Limit the queue", "Check outcomes", "Compare shifts"]
---

A fraud detection model can rank payments by risk, but people still need time to investigate the cases it selects. One useful evaluation starts by fixing how many reviews a team can complete and asking which labeled cases reach that team in time.

Consider a fictional day with 10,000 payments and 20 confirmed fraud labels. A system that labels everything routine would report 99.8% accuracy while finding none of the twenty cases. A review team needs a different measure of success.

## Read the queue in two directions

Suppose investigators review the highest-scoring 100 payments and find twelve of the twenty labeled cases.

- **Precision is 12%.** Twelve of the 100 reviewed payments carried a fraud label. The other 88 consumed review time as well.
- **Recall is 60%.** Twelve of the twenty labeled cases reached investigators. Eight fell outside the review queue.

The [scikit-learn precision and recall example](https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html) explains how these measures change as the decision threshold moves. A fixed review capacity introduces an additional constraint. The score of the last payment admitted to the queue can change from one shift to the next.

## Replay the day as it happened

Imagine analysts have 50 review slots in each of two shifts. Of the highest-ranked 100 payments across the entire day, 75 arrive in the morning and 25 in the afternoon.

A daily ranking assumes the team can review all 75 morning cases. If reviews must finish within their shift, **25 morning cases lose their places** and 25 lower-ranked afternoon cases enter the queue. The number of reviews stays constant. The labels for those exchanged cases determine whether the result improves or deteriorates.

Write down the cutoff time, tie-breaking rule and policy for unreviewed cases before comparing models. Use only information available at the decision time for scoring. Keep later confirmations for evaluating outcomes, and identify cases whose labels are still unresolved.

## Connect the metric to the decision

In my [Fraud Intelligence Lab](/projects/credit-card-fraud-detection/), I compared two models using the same hourly limits. The [209-review case study](/case-studies/fraud-review/) shows how a change in capacity altered the comparison on historical data.

A flagged transaction is a candidate for review. Assess the actual outcome separately, including investigation time, customer impact and whether any loss was prevented. A historical fraud label alone cannot establish those consequences.
