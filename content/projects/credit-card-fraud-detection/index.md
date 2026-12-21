---
title: Fraud Intelligence Lab
date: 2026-12-05
summary: How much fraud can different models flag when investigators have the same number of reviews?
eyebrow: Applied machine learning
stage: Offline research
weight: 6
category: ai
case_study: true
role: Research design and engineering
links:
  - type: site
    label: Open the research dashboard
    url: https://fraud-intelligence-lab.onrender.com/
  - type: other
    label: Read the benchmark report
    url: https://github.com/jsibitoye/cc_fraud_detection/blob/a8df429755fd850419e8b6b0ef52a48382d267ef/reports/independent_ulb_2026_12_05/evaluation.md
  - type: code
    url: https://github.com/jsibitoye/cc_fraud_detection
tags:
  - Fraud detection
  - Model evaluation
  - CatBoost
  - Logistic regression
---

## My role

I designed the benchmark and built the research dashboard. I reserved the final 42,439 anonymized card transactions in the ULB–Worldline dataset for evaluation. They span roughly six hours and include 52 transactions labeled as fraud.

## What 209 reviews found

Each model ranked the same transactions at the end of each hour. I compared the top-ranked cases using the same hourly review limit for both models.

| Outcome | CatBoost | Logistic regression |
| --- | ---: | ---: |
| Reviews | 209 | 209 |
| Fraud cases flagged | 42 | 40 |
| False alerts | 167 | 169 |
| Fraud cases missed | 10 | 12 |

**With 422 reviews, both models flagged 42 cases.** The extra 213 reviews uncovered two more fraud cases for logistic regression and none for CatBoost.

## What the results mean

CatBoost reached the same total with 213 fewer reviews in this six-hour historical sample.

The offline lab displays recorded results and includes a separate hypothetical workload calculator. The figures below come from earlier experiments with synthetic data.

## Engineering the research

Merged engineering changes strengthen case review, source verification and reproducible evaluation. The latest verification code recalculates frozen retrospective and streaming review queues, independently replays five random-review capacity policies, and rejects ambiguous JSON or invalid metric counts. Six further merged changes independently recompute workload rates and fixed hypothetical costs, average precision and ROC AUC, calibration metrics, paired-block uncertainty, precision–recall curves, and fraud-labeled amounts in the synthetic benchmark. They detect contradictory report claims and disclose missing legacy coverage. These are source-level research integrity improvements; the frozen model, data, thresholds and reported results are unchanged. They do not establish actual savings or new predictive performance.

[Explore the merged improvements](https://github.com/jsibitoye/cc_fraud_detection/pulls?q=is%3Apr+is%3Amerged) · [Archive validation](https://github.com/jsibitoye/cc_fraud_detection/pull/7) · [Scenario replay](https://github.com/jsibitoye/cc_fraud_detection/pull/8) · [Queue replay](https://github.com/jsibitoye/cc_fraud_detection/pull/9) · [Random-review baselines](https://github.com/jsibitoye/cc_fraud_detection/pull/10) · [Report validation](https://github.com/jsibitoye/cc_fraud_detection/pull/11) · [Reproduction guide](https://github.com/jsibitoye/cc_fraud_detection/pull/12)

[Workload verification](https://github.com/jsibitoye/cc_fraud_detection/pull/13) · [Ranking metrics](https://github.com/jsibitoye/cc_fraud_detection/pull/14) · [Calibration](https://github.com/jsibitoye/cc_fraud_detection/pull/15) · [Uncertainty](https://github.com/jsibitoye/cc_fraud_detection/pull/16) · [Precision–recall curves](https://github.com/jsibitoye/cc_fraud_detection/pull/17) · [Synthetic amounts](https://github.com/jsibitoye/cc_fraud_detection/pull/18)
