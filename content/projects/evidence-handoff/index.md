---
title: Evidence Handoff
date: 2026-12-15
summary: Check whether received evidence files match their manifest, with clear results for altered, missing, and additional files.
eyebrow: Incident response tooling
stage: Interactive demo
weight: 9
category: security
visual: security
case_study: true
role: Design and engineering
tags:
  - Evidence integrity
  - SHA-256
  - BagIt
  - Python
links:
  - type: site
    label: Try the sample handoff
    url: https://evidence-handoff.onrender.com/
---

## The problem

An evidence handoff needs a clear answer: do the received files match the recorded set? A missing file, changed byte, or replaced manifest should produce a distinct result.

## What I built

I built a browser verifier and Python command-line tool that compare selected files with a separate manifest. They check filenames, byte sizes, and hashes, and distinguish a matching file set from one verified against an independently supplied digest.

The browser also checks BagIt folders, supports SHA-256 and SHA-512 manifests, and produces a downloadable verification report. File processing stays on the device.

## Try it

Run the intact and altered samples to compare the results, or try the sample BagIt folder. The public demo uses synthetic or publicly shareable files.
