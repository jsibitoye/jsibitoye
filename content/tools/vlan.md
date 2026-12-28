---
layout: handbook
title: VLAN and subnet planner
description: Allocate nonoverlapping IPv4 subnets to groups of devices. Compare the room left in each subnet after reserving an address for its gateway.
topic: Network segmentation
weight: 20
---

## Size the largest zone first

For 120 guest devices, allow one gateway address plus the network and broadcast addresses. That is 123 addresses, rounded up to a 128-address /25. A /26 fits the 40 staff devices and a /28 fits the 12 equipment endpoints. In the example, the smallest subnet has capacity for just **one more device** after the gateway.

Increase the equipment count to 14. Its allocation must grow to a /27. That single change illustrates why a migration plan should allow for expansion, redundant gateways and devices reserved for maintenance.

## What the plan leaves open

VLAN IDs separate broadcast domains. They do not define what can cross a routed boundary. For each zone, identify the services it needs, who approves exceptions and how a service owner can verify that the intended workflow still works. A proposed addressing plan cannot establish whether any addresses are in use.

Read the [network security architecture guide](/guides/network-security-architecture/) or work through a [healthcare segmentation example](/guides/healthcare-segmentation/).
