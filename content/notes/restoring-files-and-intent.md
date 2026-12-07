---
title: A restored file can still be outdated
summary: Recovery needs both intact files and the requirements they are expected to meet.
date: 2026-12-03
layout: note
project: continuity-checkpoint-cli
---

The Continuity Checkpoint pilot restored two versions of a small scheduler. Both recovered eight selected files, matched their recorded hashes and permission modes, and passed their own four version-specific checks.

Yet the original version still accepted a 21-minute task against a 20-minute capacity. Its tests described the older behavior. A later requirement and corrected version rejected that case.

## The lesson

File integrity answers whether recovery reproduced what was captured. It does not answer whether that work satisfies the latest requirement.

The pilot preserved both source versions and the newer requirement history. Keeping that distinction inspectable is more useful than treating a successful restore as an all-purpose green light.

## Try the comparison

The replay shows recorded results from the controlled Linux experiment. It does not execute the CLI in your browser or check a current workspace. The report's workspace-freshness field remained `not_checked` for both recoveries.

[Explore the recovery replay](/projects/continuity-checkpoint-cli/#continuity-replay) · [Read the pilot report](https://github.com/jsibitoye/continuity-checkpoint-cli/blob/main/docs/PILOT_REPORT.md)
