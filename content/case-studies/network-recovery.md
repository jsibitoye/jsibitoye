---
title: "When should a network alert trigger automatic recovery?"
description: "A self-healing network simulation compares packet loss with high CPU and memory use, then tests how an intervention threshold changes the decision."
topic: "Network reliability"
weight: 50
layout: handbook
tool: latency
flow: ["Observe telemetry", "Estimate the fault", "Decide whether to act"]
---

When packets start disappearing, restarting an application can interrupt users while leaving the network problem untouched. In my 2025 self-healing network experiment, I wanted to know how a recovery system could pause after detecting unusual behavior and consider which fault might explain it.

## Two decisions behind one alert

In the July simulation, a Random Forest flagged unusual readings. A Bayesian network used CPU load, memory use and packet loss to estimate possible faults. I then applied an 80% threshold to decide whether to simulate a response.

| Input pattern | Simulated diagnosis | Decision at 80% |
| --- | --- | --- |
| High CPU and memory use | 90% probability of a container crash | Simulate recovery |
| High packet loss alone | 70% probability of a network delay | Hold for review |

I set the probabilities for this experiment. The 90% figure describes one simulated condition. It cannot tell us how often the system would correctly diagnose real incidents.

## What happens if the threshold changes?

Keep the two estimates fixed and move only the decision threshold. At 65%, both alerts clear it. At 95%, neither does. The detector and the diagnosis stay exactly the same, yet the number of simulated interventions ranges from two to zero.

This is why I would review the cost of an unnecessary action alongside the cost of waiting. A team operating a busy service needs to know how often an intervention interrupts healthy traffic and how long a genuine outage continues when the system holds back.

## What the prototype demonstrates

The August [public prototype](https://github.com/jsibitoye/ai-self-healing-networks) separates telemetry collection, detection, diagnosis and recovery into Python modules. It streams sample measurements and loads a trained detector. The later stages simulate decisions without changing a live network.

A next evaluation would use independently confirmed incidents. I would record the actual fault, the evidence available at decision time, the proposed action and whether an operator would have approved it. I would score diagnostic errors separately from unnecessary interventions. That distinction helps identify whether the model or the response policy needs work.

See the [original simulation chart and project](/projects/self-healing-network-prototype/) and [self-healing networks guide](/guides/self-healing-networks/). The [latency and packet loss simulator](/tools/latency/) explores network symptoms separately.
