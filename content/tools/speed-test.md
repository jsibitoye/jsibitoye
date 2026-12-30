---
layout: handbook
title: Internet connection speed test
description: Measure download speed, web latency and jitter to this site. Compare the results of timed samples in your browser.
topic: Connection diagnostics
category: Network & infrastructure
weight: 4
---

## One run includes a warm-up

Pause other downloads and keep this tab visible. The first small request and first 2 MiB download warm the connection. Neither counts toward your result.

Standard measures eight downloads over at least seven seconds on a successful run. If a sample fails or the range exceeds 25% of the median, it tries three more. Quick measures four over at least four seconds. Standard uses up to 24 MiB plus 9 KiB of probes, Quick up to 10 MiB plus 6 KiB. Protocol overhead is extra.

## Reading your result

**Download** is the median speed of complete 2 MiB responses, including request time. The dial shows live estimates first. Fewer than three successful samples give no speed. A wide range means readings varied during this run.

**Web latency** is the median time for a small HTTPS response. **Jitter** is the mean change between consecutive timings. A missed response breaks the sequence.

This measures the route to this site. Browser, device and delivery network conditions can limit the result. Nothing is uploaded. For upload testing, [Cloudflare](https://speed.cloudflare.com/about) and [Measurement Lab](https://speed.measurementlab.net/) have separate privacy policies. To explore delays offline, try the [latency simulator](/tools/latency/).
