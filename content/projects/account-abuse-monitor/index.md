---
title: Account-Abuse Monitor
summary: An investigation workflow connecting application audit events, durable delivery, Splunk confirmation, and reviewable cases.
eyebrow: Security engineering
stage: Supervised pilot
weight: 4
category: security
visual: security
tags:
  - Python
  - FastAPI
  - PostgreSQL
  - Splunk
---

## Purpose

Give investigators a traceable path from application audit events to evidence they can review.

## What I built

Implemented an authenticated metadata collector, a PostgreSQL outbox, and a separate worker for Splunk delivery and search confirmation. Role-controlled case review records investigation decisions.

## Status

A supervised synthetic pilot, with controlled commissioning and recovery exercises.
