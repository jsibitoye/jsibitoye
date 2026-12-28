---
title: "What is cybersecurity? A practical engineering guide"
description: "Follow a fictional payment approval from sign-in to recovery and see how cybersecurity protects access, evidence and the ability to keep working."
weight: 10
topic: "Security fundamentals"
tool: risk
layout: handbook
flow: ["Sign-in", "Approval", "Audit record", "Recovery"]
---

Cybersecurity is the work of protecting systems, information and services from unauthorized access, unwanted changes and disruption. A useful way to see what that means is to follow one decision through a system.

Imagine a payment waiting for approval. An employee signs in at 9:02, receives a new role at 9:04 and approves the payment at 9:05. All three events might be legitimate. The question for a reviewer is whether someone authorized the employee to make **that decision, at that time**.

## What needs protecting?

Start with three properties that can fail independently.

- **Confidentiality.** A reviewer can see the details needed to decide the case. Other employees should have no access to those details.
- **Integrity.** The amount and destination that the reviewer sees must match what the payment service processes. A change after approval should trigger another review.
- **Availability.** An authorized reviewer needs a working service. If the review system goes down, the team needs a documented way to hold and reconcile outstanding items.

A working sign-in screen tells us very little about the last two properties.

## What evidence would settle the question?

For this fictional payment, I would look for the role change, the person who authorized it, its effective time and the exact version of the payment reviewed. If the assignment was temporary, I would also check when it ended. A snapshot of today's permissions cannot establish what someone could do yesterday.

A missing record deserves its own investigation. In [Trail, my account-abuse monitor](/projects/account-abuse-monitor/), the application records an event, a delivery service accepts it, and a separate search checks the returned data. Those steps can succeed at different times. An analyst who sees only the delivery receipt could mistakenly believe the investigation record is ready.

## Walk through the decision

Try the [fictional LedgerScope payment review](/projects/ledgerscope/#demo). Before deciding what to do, write down one fact you can verify, one unresolved question and the evidence that would change your decision.

Then consider recovery. If role assignment was incorrect, who can correct the permission? Who checks other payments made during that interval? Who signs off on resuming the workflow?

The [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework) groups security work into six functions. In this example, governance assigns responsibility, identification maps the payment process, protection limits access and detection flags the sequence. Response and recovery carry the team through review and reconciliation. The exercise is complete when someone can explain the outcome from the records.
