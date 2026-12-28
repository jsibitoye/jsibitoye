---
title: "Healthcare network segmentation during a device rollout"
description: "Plan a managed tablet rollout around enrollment, application access and the shift handoff. Use a fictional readiness check without patient data."
weight: 80
topic: "Healthcare networks"
tool: vlan
layout: handbook
flow: ["Enroll device", "Apply policy", "Verify workflow", "Hand off"]
---

During an [overnight hospital rollout](/experience/#networking), I configured network segments, reimaged endpoints and enrolled tablets in mobile device management. When the morning staff arrived, I worked with them to resolve remaining device issues. The handoff is where an abstract network diagram meets the tasks people need to complete.

Healthcare network segmentation separates devices and services according to the access they require. A managed tablet, a visitor’s phone and an administrative workstation can share a building while using different communication paths.

## Draw two versions of the tablet

In this fictional exercise, draw the same tablet twice. The first drawing shows a newly issued device reaching its enrollment service. The second shows a managed device receiving policy updates and reaching a staff application. Each drawing should identify what must work at that stage.

- **Enrollment.** Confirm the management service recognizes the test device and has assigned the intended configuration.
- **Daily use.** Have an authorized representative sign in to a test application and complete a representative task with synthetic data.
- **Ongoing management.** Check that the device receives a routine policy update in its normal network segment. Record the latest confirmed update time.

A tablet can pass the first two checks while failing the third. If management updates only work on the enrollment network, last night's successful setup may conceal a maintenance problem.

## Count devices by the task they passed

Imagine a test group of twelve tablets. All twelve enroll, eleven complete the application workflow and ten confirm a policy update. How many passed all three checks?

The answer could be **nine or ten**. If the application failure is one of the two devices missing an update, ten passed everything. If it is a different device, only nine did. A readiness report needs a row for each test device to resolve that ambiguity.

## Keep the handoff useful

Agree on acceptance criteria, an escalation contact and a fallback with the clinical and technical owners before a change. Use approved test equipment and keep real patient information out of training examples. Clinical equipment requires separate review with the relevant care, biomedical and vendor teams.

The [NIST medical device security practice guide](https://csrc.nist.gov/pubs/sp/1800/8/final) examines connected infusion pumps, a different class of equipment. Its architecture is useful for studying how dependencies shape a segmentation plan. The [shared-service network guide](/guides/network-security-architecture/) shows how to document those dependencies in a traffic matrix.
