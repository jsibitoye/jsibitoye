---
title: "What 209 fraud reviews found in 42,439 transactions"
description: "CatBoost and logistic regression ranked the same card transactions under equal hourly review limits. Doubling the review budget changed the comparison."
topic: "Financial fraud detection"
weight: 60
layout: handbook
tool: risk
flow: ["Rank each hour", "Limit reviews", "Count labeled cases"]
---

A fraud model can flag more suspicious transactions than an investigation team can review. In my Fraud Intelligence Lab, I asked a question that matters at the end of a shift. If both models get the same number of reviews, how many known fraud cases make it into each queue?

## Keep the workload constant

I reserved the final 42,439 anonymized card transactions in the ULB–Worldline dataset for evaluation. They covered roughly six hours and included 52 transactions labeled as fraud. Each model ranked the available cases at the end of each hour, subject to the same hourly review limit.

The order matters. Selecting the highest scores across the entire period would let later cases compete for review slots that had already passed. An hourly queue keeps the decision tied to what an investigator could consider at the time.

| Result at 209 reviews | CatBoost | Logistic regression |
| --- | ---: | ---: |
| Fraud cases flagged | 42 | 40 |
| False alerts | 167 | 169 |
| Fraud cases missed | 10 | 12 |
| Share of all fraud cases flagged | 80.8% | 76.9% |
| Share of reviews with a fraud label | 20.1% | 19.1% |

The last two rows use different denominators. CatBoost flagged 42 of the 52 known fraud cases, yet only 42 of its 209 reviews carried a fraud label. A team planning the workload needs both numbers.

## What the next 213 reviews added

At 422 reviews, each model flagged 42 cases. The extra capacity brought logistic regression two additional cases and CatBoost none. Equal totals do not establish that both models selected the same transactions. A comparison of the individual queues would be needed to answer that question.

## What can travel beyond this sample?

The two-case difference is a result from one historical interval. It provides no evidence of realized savings or a durable advantage across institutions. I would repeat the comparison across other time windows and check how the cost of reviewing alerts changes the decision.

I designed the benchmark and built the [offline research dashboard](https://fraud-intelligence-lab.onrender.com/). The [fixed benchmark report](https://github.com/jsibitoye/cc_fraud_detection/blob/a8df429755fd850419e8b6b0ef52a48382d267ef/reports/independent_ulb_2026_12_05/evaluation.md) records this evaluation. The [project notes](/projects/credit-card-fraud-detection/) distinguish these results from synthetic experiments. See the [fraud detection guide](/guides/fraud-detection/) for the broader evaluation method.
