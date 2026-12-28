---
title: "Network security architecture for a shared service"
description: "Plan network segmentation around a reporting service. Work through a traffic matrix, identity checks and the effect of a missing dependency."
weight: 30
topic: "Network security"
tool: vlan
layout: handbook
flow: ["Staff device", "Application", "Reporting service", "Audit trail"]
---

A branch office needs a reporting service. Employees should be able to read reports, administrators maintain the application and a scheduled process refreshes the data. How many different kinds of access does that require?

Network security architecture describes which systems may communicate, where the rules take effect and how the organization verifies the result. A useful first drawing puts a verb on each line between systems. *Read*, *maintain* and *refresh* describe different responsibilities, even when they involve the same report.

## Turn the drawing into a traffic matrix

This simplified example records the purpose of each connection. A production design would also document the owner, approved service, environment and change history for every row.

| Source | Destination | Intended use |
| --- | --- | --- |
| Staff devices | Application | Request published reports |
| Application | Reporting service | Read approved data |
| Scheduled worker | Reporting service | Refresh a dataset |
| Management zone | Application | Authorized maintenance |

One omission matters. The design gives staff devices no direct path to the underlying data service. The application can check which reports a given user may read. The refresh process has a separate identity so that its write activity is distinguishable from an employee viewing a page.

## Place controls where decisions happen

A virtual LAN groups devices into a logical network segment. When traffic crosses segments, a router or firewall can enforce the approved communication policy. The application still needs to check whether a signed-in user has permission to open a particular report. See the [NIST guide to firewall policy](https://csrc.nist.gov/pubs/sp/800/41/r1/final) for the role of network and host controls.

My [AWS landing zone design](/projects/cloud-security-landing-zone/) brings network boundaries, identity permissions and centralized logging together. The [role-based application prototype](/projects/itechsvc-iam-app/) illustrates the separate decision about who can see a restricted page.

## Follow one failure back to the matrix

Imagine users can sign in and open yesterday’s report, but today's figures are missing. The application path is working well enough to return a page. The refresh path needs separate attention.

Compare the scheduled job’s last completion time, the dataset version and the application’s displayed freshness time. A report that labels stale figures as current creates a data integrity problem even when every network link is up.

In the [VLAN planner](/tools/vlan/), sketch zones with fictional device counts. Try `10, Staff, 40` and `20, Management, 6` on separate lines. Keep the purpose of each permitted flow beside the plan so another engineer can explain why it exists.
