---
layout: handbook
title: Fiber-optic link budget calculator
description: Estimate how much optical power remains after fiber attenuation, connectors, splices and a design reserve. Check the margin against receiver sensitivity.
topic: Fiber optics
weight: 30
---

## Follow the light through a 10 km link

The example transmitter delivers at least −3 dBm. The receiver needs −18 dBm, leaving **15 dB** of available loss. Fiber attenuation accounts for 3.5 dB, two mated connector pairs add 1 dB, and four splices add 0.4 dB. The predicted receive power is −7.9 dBm.

With 4.9 dB of path loss and 3 dB set aside for engineering reserve, the remaining margin is **7.1 dB**. Try a longer span or add another connector pair to see how the margin changes.

## Before accepting a link

Use specifications for the same wavelength and direction. Include other passive losses in the design allowance. Separately check maximum transmit power against the receiver's overload limit. A positive margin here cannot establish safe operation at the high end or certify an installed link.

See the [Fiber Optic Association’s loss budget guide](https://www.thefoa.org/tech/lossbudg.htm) and my [fiber splice and link loss example](/guides/fiber-optics/).
