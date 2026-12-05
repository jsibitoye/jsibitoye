---
title: A delivery receipt is one checkpoint
summary: Why event intake, transport, and searchable evidence need distinct states.
date: 2026-12-03
layout: note
project: account-abuse-monitor
---

An event can reach a collector, be accepted by a transport endpoint, and still not be available to an investigator. Treating those milestones as one “success” hides a useful distinction.

In Account-Abuse Monitor, a PostgreSQL outbox preserves pending delivery work. A separate worker sends it onward, while a later search confirms whether the evidence can be retrieved in Splunk.

## The decision

Compare the complete returned payload with the stored event. Matching an event identifier alone could conceal changed content. A conflicting duplicate needs to remain visible as a failed observation, even when one matching record exists.

## What I want an investigator to see

A traceable route from an application event to the evidence available for review. A transport receipt alone should not be presented as a confirmed search result.

The current system is a supervised synthetic pilot. That boundary matters: a controlled exercise can demonstrate a workflow without establishing unattended production reliability.

[Explore the case study](/projects/account-abuse-monitor/)
