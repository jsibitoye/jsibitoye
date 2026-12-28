---
title: "How self-healing networks decide when to intervene"
description: "Design a recovery decision around packet loss, user impact and a stop condition. See how two networks with identical loss rates can behave differently."
weight: 40
topic: "Network reliability"
tool: latency
layout: handbook
flow: ["Observe", "Diagnose", "Act or wait", "Verify service"]
---

A self-healing network uses observations about service health to choose a recovery action and check its effect. The hardest part can be deciding to wait. An unnecessary restart may interrupt users who still have a working connection.

Consider two simulated paths. Each carries 1,000 packets over 100 seconds at a steady ten packets per second. Each loses ten packets. Both report **1% loss** for the full interval.

## What the average hides

On path A, one packet disappears every ten seconds. On path B, all ten packets disappear during one second. A short request that depends on that second of traffic may experience a very different delay on path B. The effect depends on the application, retries and timing.

A dashboard showing only the full interval leaves out the feature that distinguishes the paths. Keep the short observation windows alongside the totals. Pair them with a measure of user impact, such as the number of requests that exceeded the service’s agreed response time.

The [Google SRE chapter on monitoring](https://sre.google/sre-book/monitoring-distributed-systems/) explains how observations from a user's perspective complement internal measurements. Both help when several possible faults produce the same alert.

## Give each decision a separate test

1. **Observation.** Are the measurements recent and complete? A missing sample should stay marked as missing.
2. **Diagnosis.** Do service health, resource use and network measurements point to the same cause? If they conflict, preserve the uncertainty for a reviewer.
3. **Action.** Does the approved response address the likely fault? Define the scope, maximum attempts and conditions for human review.
4. **Verification.** Repeat the service check across a comparable interval. Count failed and slow requests, including those that occurred while the response ran.

## Compare the action with doing nothing

In a lab, replay the same workload twice. Leave the first run alone. In the second, apply the proposed recovery policy. If both runs settle after 30 seconds but the intervention interrupts twelve additional requests, the fact that the alert cleared is weak evidence for keeping that action.

My [self-healing network prototype](/projects/self-healing-network-prototype/) separates anomaly detection from simulated diagnosis and response. The [network recovery case study](/case-studies/network-recovery/) describes how the model treated packet loss and resource pressure. The probability values belong to that experiment. A real deployment would need independent incident labels, operating limits and service-specific acceptance criteria.
