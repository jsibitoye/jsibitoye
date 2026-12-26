---
title: Self-Healing Network Prototype
date: 2025-08-07
summary: I built a network simulation that weighs two possible causes of an alert before deciding whether to attempt recovery.
eyebrow: Network reliability · July–August 2025
stage: Research prototype
weight: 10
case_study: true
category: ai
cover: /images/telemetry-threshold.svg
cover_alt: High CPU and memory yield a 90% crash estimate. High packet loss yields a 70% delay estimate. Only the first crosses the 80% response threshold.
cover_caption: Simulated fault probabilities · July 2025
role: I connected anomaly detection, fault diagnosis and simulated recovery in Python.
links:
  - type: code
    label: View the public prototype
    url: https://github.com/jsibitoye/ai-self-healing-networks
tags:
  - Python
  - Bayesian networks
  - Network reliability
  - Machine learning
---

## When should an alert trigger a response?

A busy server can recover on its own. Restarting a service every time a reading looks unusual risks interrupting healthy traffic. I wanted to separate the decision to investigate from the decision to intervene.

## Two alerts, one threshold

In my July 2025 experiment, a Random Forest flagged unusual readings. A Bayesian network then used CPU load, memory use and packet loss to estimate two possible faults.

With both CPU and memory high, the model assigned a **90% probability** to a container crash. That cleared the 80% threshold for a simulated response. High packet loss alone put the probability of a network delay at **70%**, so the prototype held off.

I set those probabilities in the simulation. Measuring diagnostic accuracy would require testing against independently confirmed incidents.

[View the simulation chart at full size](/images/telemetry-threshold.svg)

## The August prototype

The public version separates telemetry collection, detection, diagnosis and recovery into Python modules. It streams sample measurements, including latency, and loads a trained detector. The later stages simulate what a recovery service would do without changing a live network.
