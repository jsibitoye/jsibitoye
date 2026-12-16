<picture>
  <source media="(max-width: 650px)" srcset="./profile/intro-compact.svg" />
  <img src="./profile/intro.svg" width="100%" alt="Joshua Seyi Ibitoye · Security engineering and applied research" />
</picture>

<p align="center">
  <a href="https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md"><strong>26 PRs merged</strong></a> · <a href="https://github.com/jsibitoye/jsibitoye/blob/main/profile/reviews.md"><strong>67 reviewed</strong></a> · <a href="https://www.researchgate.net/profile/Joshua-Ibitoye-2"><strong>250+ citations</strong></a>
</p>

## Open-source security

My **[10 merged changes across 9 security projects](https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md#security-tools)** include fixes released in [pySigma 2.4.1](https://github.com/SigmaHQ/pySigma/releases/tag/v2.4.1), [EVTX 2026.12.0](https://github.com/EricZimmerman/evtx/releases/tag/2026.12.0) and [Protobom Storage 0.2.2](https://github.com/protobom/storage/commits/v0.2.2/).

**Windows forensics** · I fixed a parser that read some true values as false. The [maintainer tested 852 logs](https://github.com/EricZimmerman/evtx/pull/282#issuecomment-7708371784) and verified **341 corrected values** against a second parser.

**CISA** · The CSAF team credited me in **two merged fixes** covering [missing CVSS scores](https://github.com/cisagov/CSAF/pull/541) and [sector names containing commas](https://github.com/cisagov/CSAF/pull/543).

**Microsoft** · I showed how a SARIF Tools export could downgrade a major finding to informational. The [author fixed it and added tests](https://github.com/microsoft/sarif-tools/pull/119#issuecomment-7685977695). I have [7 open PRs across 5 Microsoft projects](https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md#microsoft), with [reviewer approval on Component Detection #1915](https://github.com/microsoft/component-detection/pull/1915#pullrequestreview-6289985800).

[Full contribution record](https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md) &nbsp; · &nbsp; [18 reviews that led to changes](https://github.com/jsibitoye/jsibitoye/blob/main/profile/reviews.md)

## Tools I built

**[Trail](https://jsibitoye-portfolio.onrender.com/projects/account-abuse-monitor/)** · Verifies account events in Splunk. I [tested a relay outage](https://jsibitoye-portfolio.onrender.com/notes/delivery-is-not-confirmation/) and confirmed delivery after restart.

**[Fraud Intelligence Lab](https://fraud-intelligence-lab.onrender.com/)** · With a budget of 209 reviews, CatBoost flagged **42 of 52** fraud cases in a [historical test](https://github.com/jsibitoye/cc_fraud_detection/blob/main/reports/independent_ulb_2026_12_05/evaluation.md).

**[Evidence Handoff](https://evidence-handoff.onrender.com/)** · Checks file integrity in your browser. Try the samples to identify altered or missing files.

[All projects](https://github.com/jsibitoye/jsibitoye/blob/main/profile/work.md) &nbsp; · &nbsp; [Continuity Checkpoint CLI](https://github.com/jsibitoye/continuity-checkpoint-cli)

## Research and internet policy

**[ICANN85 Fellow](https://www.icann.org/en/system/files/files/icann85-fellowship-program-post-meeting-report-12mar26-en.pdf#page=30)** · [ICANN’s DNS root key report](https://itp.cdn.icann.org/en/files/domain-name-system-dns-engineering/summary-report-proposed-root-ksk-algorithm-rollover-04-05-2026-en.pdf#page=9) cites my recommendation to monitor validation failures and fallback behavior during the transition between signing algorithms.

[11 papers and preprints](https://github.com/jsibitoye/jsibitoye/blob/main/profile/work.md#papers) · [6 ICANN consultations](https://github.com/jsibitoye/jsibitoye/blob/main/profile/work.md#internet-governance) · [Credentials](https://jsibitoye-portfolio.onrender.com/credentials/)

---

**[Portfolio](https://jsibitoye-portfolio.onrender.com/)** &nbsp; · &nbsp; [LinkedIn](https://www.linkedin.com/in/jsibitoye/) &nbsp; · &nbsp; [Contact](https://jsibitoye-portfolio.onrender.com/#contact)

<!--
This repository also contains the Hugo portfolio.
Local development: pnpm install, then pnpm dev
Production checks: pnpm build, then pnpm run search:index
-->
