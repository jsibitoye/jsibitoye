---
title: "Fiber-optic networking and the link loss budget"
description: "Calculate expected fiber, connector and splice losses, compare them with the optical power budget and understand what a splicer reading can tell you."
weight: 90
topic: "Fiber optics"
tool: fiber
layout: handbook
flow: ["Transmit power", "Path losses", "Receive power", "Margin"]
---

My fusion splicer displayed **0.02 dB** after I prepared, realigned and joined two fibers in a [lab exercise](/experience/#networking). That figure was the machine’s estimate for one joint. It left a larger question open. Would enough light reach the receiver across the entire installed path?

A fiber link budget compares the loss a connection can tolerate with the loss expected from its components. Optical power in dBm describes a level relative to one milliwatt. A loss in dB describes the difference between two power levels.

## Add up one path

Suppose a design uses a transmitter with minimum output of −4 dBm and a receiver with sensitivity of −14 dBm. The difference gives a **10 dB power budget**. The following assumptions describe a teaching example at a single wavelength. Replace them with specifications for the actual equipment, fiber and wavelength under consideration.

| Component | Calculation | Expected loss |
| --- | --- | ---: |
| Fiber | 4 km × 0.35 dB/km | 1.40 dB |
| Mated connector pairs | 4 × 0.50 dB | 2.00 dB |
| Fusion splices | 6 × 0.10 dB | 0.60 dB |
| Total | One direction | 4.00 dB |

At the stated minimum launch power, the expected receive level is −8 dBm. That leaves 6 dB above the sensitivity limit. If the design reserves 3 dB for future changes and uncertainty, **3 dB remains unallocated**. A separate check using maximum launch power and minimum loss is needed to avoid exceeding the receiver’s maximum input level.

## Which improvement matters most?

Reducing every assumed splice loss by half would save 0.30 dB. Removing one unnecessary connector pair would save 0.50 dB under these assumptions. The larger opportunity is easy to miss when attention is fixed on the splicer display.

## Verify the installed link

The Fiber Optic Association describes how to [estimate expected losses](https://www.thefoa.org/tech/loss-est.htm) and [measure end-to-end insertion loss](https://www.thefoa.org/tech/ref/basic/test.html) with a reference light source and power meter or an optical loss test set. Record the wavelength, reference method, direction and test endpoints so that the measured path matches the budget.

Try the [fiber budget calculator](/tools/fiber/) with the figures above. Change the connector count and compare how much margin remains before changing the route length.
