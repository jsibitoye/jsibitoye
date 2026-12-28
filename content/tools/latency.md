---
layout: handbook
title: Network latency and packet loss simulator
description: Simulate round-trip delays and dropped packets. See how the average and the slowest replies change when you vary delay, loss and sample size.
topic: Network reliability
weight: 40
---

## What a quick average can miss

Start with 100 packets, a 30 ms round trip and up to 8 ms of variation in either direction. Replies can land between 22 ms and 38 ms. A 2% loss probability means two losses on average across many runs. A particular sample may show more or fewer.

Keep the seed unchanged to reproduce a trial. Change it to see a different sample. Set loss to 100% and notice what happens to the delay statistics. With no replies there is no round-trip time to average.

## How to read the result

The 95th percentile is the delay at or below which at least 95% of returned samples fall. Missing packets are counted separately. The simulator sends no traffic and models independent drops. It cannot reproduce every burst, route change or queue.

In the [network recovery case study](/case-studies/network-recovery/), packet loss and resource use led to different decisions. Read [how self-healing networks work](/guides/self-healing-networks/) to explore the difference between a symptom and a diagnosis.
