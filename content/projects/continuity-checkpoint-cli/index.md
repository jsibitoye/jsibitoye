---
title: Continuity Checkpoint CLI
summary: Recover selected project files together with the requirements and decisions that explain their state.
eyebrow: Developer tooling
stage: Technical preview
weight: 5
category: tools
visual: terminal
case_study: true
role: Creator, with ChatGPT assistance
decision: Preserve immutable requirement history alongside verified source snapshots.
evidence: Two source states and two requirement revisions recovered across separate CI jobs.
related_notes:
  - restoring-files-and-intent
tags:
  - Python
  - SQLite
  - Linux
  - GitHub Actions
links:
  - type: code
    label: View source
    url: https://github.com/jsibitoye/continuity-checkpoint-cli
  - type: other
    label: Read the recovery report
    url: https://github.com/jsibitoye/continuity-checkpoint-cli/blob/main/docs/PILOT_REPORT.md
---

## The problem

Restoring files does not necessarily restore the understanding needed to continue a project. A snapshot can faithfully recover old code while omitting the newer requirement that makes that code obsolete. Continuity Checkpoint keeps selected source files and explicit project context together.

## My role

I created this independent Linux command-line utility with ChatGPT assistance. It combines verified snapshots, versioned requirements and decisions, action records, complete-store backups, and continuation packets in a Python and SQLite implementation.

## The decision

**A changed requirement creates a new revision; it does not rewrite history.** Each source snapshot references the requirement state captured with it. Recovery verifies the saved files and restores into a new destination, leaving existing work untouched.

The tradeoff is explicit capture and revision management. In return, a continuation packet can distinguish the state the code came from and the latest saved requirements. Optional backup encryption protects exported archives; the working SQLite store remains plaintext.

## What the recovery showed

The public pilot used an isolated copy of an existing task scheduler. Its baseline accepted a 21-minute task into a bin with capacity 20. The exercise saved a new capacity requirement, added a guard in the isolated copy, and retained both versions.

After the disposable source workspace and store were removed, a separate CI job recovered both snapshots and both requirement revisions. File hashes and permission modes matched, and four application checks passed for each recovered state. The baseline reproduced its original bug; the corrected state rejected the oversized task. The upstream scheduler was unchanged.

## Current boundary

This is a public technical preview for Linux, with no general reuse license. It restores successfully captured selections, not uncaptured edits or conversations. The controlled recovery establishes reproducible behavior, not production adoption or a recovery-time guarantee.
