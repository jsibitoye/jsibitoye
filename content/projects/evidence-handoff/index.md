---
title: Evidence Handoff
date: 2026-12-16
summary: Six on-device tools for checking messages, links, QR codes, IP addresses and files before acting or sharing.
eyebrow: Everyday security
stage: Live toolkit
weight: 9
category: security
visual: security
case_study: true
role: Design and engineering
tags:
  - Message inspection
  - QR codes
  - Evidence integrity
  - SHA-256
  - BagIt
  - Python
links:
  - type: site
    label: Try the security tools
    url: https://evidence-handoff.onrender.com/
---

## The problem

Suspicious messages, unfamiliar links and sensitive files often need a closer look before the next click or share.

## What I built

I designed and built six tools to inspect files, compare copies, review messages and email, examine links and QR codes, look up IP addresses, and verify evidence packages. Checks run on the device. Link and QR destinations are inspected without opening them.

Built-in examples make the first check straightforward. IP country estimates use a bundled offline database. Advanced workflows retain independent digest checks, SHA-256 and SHA-512 support, BagIt verification, downloadable reports, and a Python command-line tool.

## The latest update

The six-tool dashboard adds a message-first workflow, QR screenshot inspection and recovery guidance for someone who has already clicked or shared information. The merged build passed Linux, Windows, Chromium and Firefox checks before deployment. A subsequent merged accessibility fix keeps the inspection verdict visible after keyboard submission at enlarged text sizes.

## Try it

Inspect a renamed document, compare two invoices, or review the sample payment email. Use synthetic or publicly shareable information in the demo.
