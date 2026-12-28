---
layout: handbook
title: IPv4 and IPv6 subnet calculator
description: Find the network prefix, address range and size of a CIDR block. Check the IPv4 broadcast address or inspect an IPv6 prefix without expanding it by hand.
topic: Address planning
weight: 10
---

## How much space does a /26 leave?

In `192.0.2.73/26`, the prefix uses 26 of the 32 address bits. Six remain, so the block contains 64 addresses. The last octet starts a new block at 0, 64, 128 and 192. The address ending in 73 belongs to the second block.

That subnet runs from `192.0.2.64` through `192.0.2.127`. On a conventional IPv4 LAN, .64 identifies the network and .127 is its broadcast address. That leaves 62 host addresses. Reserve one for a gateway and 61 remain for endpoints.

## Where the rule changes

A point-to-point /31 can use both IPv4 addresses under [RFC 3021](https://www.rfc-editor.org/rfc/rfc3021.html). A /32 identifies a single address. IPv6 has no broadcast address. Try `2001:db8:4::20/64` to see the range described by the first 64 bits. The count describes the address space, not a recommended device population.

Try the [VLAN planner](/tools/vlan/) to size several groups together, or [follow a network engineer through a switch migration](/guides/network-engineer/).
