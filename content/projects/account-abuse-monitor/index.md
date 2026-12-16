---
title: Trail — Account-Abuse Monitor
summary: Investigate account-abuse findings, trace their source events, and export evidence with a verifiable review history.
eyebrow: Security engineering
stage: Deployed workspace
weight: 4
category: security
visual: security
case_study: true
role: Security application development
decision: Record collection, delivery acceptance, and search confirmation as distinct states.
evidence: Twenty controlled source operations reconciled, plus a separate queued-event recovery.
related_notes:
  - delivery-is-not-confirmation
tags:
  - Python
  - FastAPI
  - PostgreSQL
  - Splunk
---

## The problem

An audit event can be recorded by an application, accepted by a transport service, and still be unavailable to an investigator. I built Account-Abuse Monitor to make those stages visible and preserve the evidence needed to explain what happened between them.

## My role

I developed the collection and investigation workflow: an authenticated collector, PostgreSQL event storage and outbox, an independent delivery worker, Splunk search verification, role-controlled case review, and bounded recovery actions.

## The latest release

The deployed workspace brings findings, events and review decisions together. Ask Trail explains the selected record and links back to its evidence.

Verified exports check the underlying source facts before download. Offline verification also checks search attempts and the sequence of review decisions, catching contradictions that a file hash alone would miss.

## The decision

**Collection, delivery acceptance, and searchable evidence have separate states.** The event and its delivery task commit together. A worker sends the stored event to Splunk; a separate search checks the complete returned payload against the expected content. An identifier match alone is insufficient.

This adds state and recovery logic, but makes an incomplete handoff visible. Exact retries retain the original event identity; conflicting payloads are rejected. Review permissions are checked separately from read access, so viewing a finding does not grant authority to change it.

## What the pilot showed

A controlled commissioning exercise reconciled all 20 planned source operations across the audit trail, sender, collector, and worker-reported search confirmation. These included allowed exports and denied requests, with matching complete payload hashes.

A separate recovery exercise stopped the relay, retained one new synthetic event, then delivered and confirmed that event after restart. Role checks also rejected unauthorized review writes and recorded permitted review transitions.

## Project status

The supervised pilot uses synthetic events to test collection, delivery, recovery and case review. Analysts decide how to respond.
