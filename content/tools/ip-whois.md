---
layout: handbook
title: IP address inspector and WHOIS
description: Inspect IPv4 or IPv6 address types privately, normalize notation, and find official network registration information.
topic: IP address information
category: Network & infrastructure
weight: 7
---

## Read an IP address

Enter a single IPv4 or IPv6 address. The inspector recognizes common private, loopback, link-local, shared, documentation, multicast and other special-purpose ranges. It processes the address locally and does not contact the host. This is a practical classification of common ranges, not a live routing or allocation database. See the [IANA IPv4 registry](https://www.iana.org/assignments/iana-ipv4-special-registry) and [IANA IPv6 registry](https://www.iana.org/assignments/iana-ipv6-special-registry) for authoritative exceptions.

## Find network registration

The [ARIN Whois/RDAP search](https://search.arin.net/rdap/) can identify the source registry and registration records for public Internet resources. Open it deliberately and paste an authorized address; the external provider receives the query and your connection information. Registry information describes address allocation or registration; it does not establish a person's identity, precise location, or whether a host is reachable or safe.

For prefix planning, use the [subnet calculator](/tools/subnet/).
