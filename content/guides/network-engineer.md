---
title: "What does a network engineer do?"
description: "Follow a switch migration from the first rack drawing to the final service check, with an IPv4 sizing example and a practical cutover checklist."
weight: 20
topic: "Network engineering"
tool: subnet
layout: handbook
flow: ["Survey", "Design", "Cutover", "Service check"]
---

A network engineer designs, connects and maintains the paths that let people and devices use services. The work can involve a fiber joint, a routing decision, an access policy and a conversation with the person who relies on the application, all in the same change window.

During a [power facility network migration](/experience/#networking), I found a switch in the equipment inventory that was missing from the rack drawings. I corrected the survey before the cutover. That discrepancy changes what an engineer needs to know before moving a single cable.

## Start with the service

Suppose a workstation depends on a shared application. An accurate drawing should connect the workstation to a switch port, the switch to its upstream path and the application to the services it needs. Record the expected network segment and the team responsible for each part. Keep those operational details in the authorized change record.

A good survey answers a practical question. If the team removes the old switch, which services would lose their only path? Two uplinks on a drawing might share the same power supply, conduit or upstream switch.

## Size the network before the move

Take a fictional office floor with 45 workstations, six shared devices and one gateway address. That is 52 IPv4 addresses before growth. A conventional /26 subnet holds 64 addresses, of which 62 are usable for hosts. Ten remain.

If 12 new devices are expected next quarter, the plan is already short by two. A /25 would provide 126 usable addresses. Alternatively, devices with different access requirements might belong in [separate security zones](/guides/network-security-architecture/). In the [subnet calculator](/tools/subnet/), compare `192.0.2.73/26` with `192.0.2.73/25` to see how the boundaries move.

## Decide when to roll back

Agree on a deadline and a service-level test with the service owner. For a 60-minute window with a 15-minute rollback and a 10-minute validation allowance, the team has **35 minutes** to complete the change and decide whether to keep it. Reserve more time if rollback is uncertain.

Before and after the move, compare the same tasks. Can an authorized user sign in, retrieve a test record and finish the workflow? Can support staff see the expected monitoring data? Record failures and owners before closing the change.

[Cisco’s network engineer role overview](https://www.cisco.com/site/us/en/learn/training-certifications/tech-roles/network-engineer.html) covers the wider mix of design, operations and automation. The thread connecting them is responsibility for a working service after the change.
