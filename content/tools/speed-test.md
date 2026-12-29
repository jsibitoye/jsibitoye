---
layout: handbook
title: Internet connection speed test
description: Measure real download throughput, web latency and jitter to this site. Compare runs without an account.
topic: Connection diagnostics
category: Network & infrastructure
weight: 6
---

## What this test measures

The workbench times ordinary HTTPS requests to this site's delivery network. It uses a fixed synthetic binary payload and bypasses the browser's cache. Server and CDN caching, browser overhead, device speed and the route to this site affect the result. Download values are end-to-end throughput estimates, not a guaranteed maximum line rate. Web latency measures elapsed time for a small HTTPS response, not ICMP ping. Jitter is the mean absolute difference between consecutive successful small-response timings; HTTP request failures are not packet loss.

## Compare like for like

Test twice in the same conditions, then repeat after switching between Wi-Fi and Ethernet or moving closer to your router. Use the same test size and close other downloads. Results are held only in the current page. A quick run transfers up to 4 MiB of test payload; a standard run up to 8 MiB, plus small probe and protocol overhead. Nothing starts automatically.

## Upload and full-line testing

This site is statically hosted, so it cannot accept upload test payloads or measure UDP loss. For a separate, full download and upload measurement, visit [Cloudflare Speed Test](https://speed.cloudflare.com/about) or [Measurement Lab](https://speed.measurementlab.net/). Read their privacy disclosures before running either service; their tests may collect connection data. This site's estimate and those services use different methods and can yield different results.

Try the [network latency simulator](/tools/latency/) for an offline model of delay and loss.
