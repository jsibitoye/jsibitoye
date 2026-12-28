---
title: "Zero trust in the cloud after a user signs in"
description: "Compare three cloud access requests and decide what to check when a user's assignment changes while a report is still open."
weight: 70
topic: "Cloud security"
tool: cloud
layout: handbook
flow: ["Identity", "Requested action", "Current policy", "Decision record"]
---

A cloud analyst opens a dashboard at 8:50. At 9:00, a temporary assignment ends. At 9:05, the analyst requests a detailed export from the same dashboard. Which permission should the application use?

Zero trust is an approach to access control that evaluates a request for a particular resource without granting automatic trust on the basis of network location or device ownership. The [NIST zero trust architecture](https://csrc.nist.gov/pubs/sp/800/207/final) describes the roles involved in making and enforcing those decisions.

## Separate three requests

In this fictional reporting system, ordinary analysts can see aggregates, a temporary assignment allows access to individual cases, and a separate permission governs exports.

| Time | Request | Expected result |
| --- | --- | --- |
| 8:50 | View a summary | Allow under the analyst role |
| 8:55 | Open an assigned case | Allow during the assignment |
| 9:05 | Export case details | Deny without export permission |

The last request should also have failed at 8:55. Expiration and the absence of export permission are two separate reasons for denying access. A single test after 9:00 cannot tell us whether both rules work.

## Change one condition at a time

Try the same case view at 8:59 and 9:01 using a controlled test account. Keep the resource, device and session constant. This isolates the time boundary. Repeat the export check during the active assignment to isolate the action boundary.

Record which component made the decision, which policy revision it used and how recently it checked the assignment. A system that caches permissions for fifteen minutes may behave differently from one that checks the current assignment on every sensitive request. Define the acceptable delay with the resource owner and measure it.

## Check what happens beyond the dashboard

A background job may produce the export after a user leaves the page. Decide which permissions the job needs, when it rechecks the request and who can retrieve a completed report. Log the decision without copying the report contents into the audit log.

My [Spring Security prototype](/projects/itechsvc-iam-app/) demonstrates sign-in and role-restricted actions. My [zero-trust cloud architecture study](/projects/zero-trust-policy-automation/) considers how identity and workload context can influence policy. The time-based example above is a design exercise for evaluating a system with temporary access.
