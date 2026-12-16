<picture>
  <source media="(max-width: 650px)" srcset="./profile/intro-compact.svg" />
  <img src="./profile/intro.svg" width="100%" alt="Joshua Seyi Ibitoye · Security engineering and applied research" />
</picture>

<p align="center">
  <a href="https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md"><picture><source media="(max-width: 650px)" srcset="./profile/merges-compact.svg" /><img width="32%" src="./profile/merges.svg" alt="26 public pull requests merged" /></picture></a>
  <a href="https://github.com/jsibitoye/jsibitoye/blob/main/profile/reviews.md"><picture><source media="(max-width: 650px)" srcset="./profile/reviews-compact.svg" /><img width="32%" src="./profile/reviews.svg" alt="67 pull requests reviewed across 45 repositories" /></picture></a>
  <a href="https://www.researchgate.net/profile/Joshua-Ibitoye-2"><picture><source media="(max-width: 650px)" srcset="./profile/citations-compact.svg" /><img width="32%" src="./profile/citations.svg" alt="250+ citations on ResearchGate" /></picture></a>
</p>

## Open-source security

I contributed **[10 merged changes across 9 security projects](https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md#security-tools)**. My fixes shipped in pySigma, EVTX and Protobom Storage.

**Windows forensics** · I fixed an EVTX parser that read some true values as false. The maintainer tested 852 logs and confirmed [341 corrected values](https://github.com/EricZimmerman/evtx/pull/282#issuecomment-7708371784) against a second parser.

**CISA** · The CSAF team credited me in [two merged fixes](https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md#cisa) for missing CVSS scores and sector names containing commas.

**Microsoft** · My review led to a [SARIF Tools fix](https://github.com/microsoft/sarif-tools/pull/119#issuecomment-7685977695) for a report that downgraded a major finding to informational. I also have [7 open PRs across 5 Microsoft projects](https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md#microsoft). A reviewer approved my Component Detection change.

[Merges and releases](https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md) &nbsp; · &nbsp; [18 reviews that prompted changes](https://github.com/jsibitoye/jsibitoye/blob/main/profile/reviews.md)

## Tools I built

**[Trail](https://jsibitoye-portfolio.onrender.com/projects/account-abuse-monitor/)** · Verifies account events in Splunk. I tested a relay outage and confirmed delivery after restart.

**[Fraud Intelligence Lab](https://fraud-intelligence-lab.onrender.com/)** · With a budget of 209 reviews, CatBoost flagged **42 of 52** fraud cases in a [historical test](https://github.com/jsibitoye/cc_fraud_detection/blob/main/reports/independent_ulb_2026_12_05/evaluation.md).

**[Evidence Handoff](https://evidence-handoff.onrender.com/)** · Checks file integrity in your browser. Try the samples to identify altered or missing files.

[All projects](https://github.com/jsibitoye/jsibitoye/blob/main/profile/work.md) &nbsp; · &nbsp; [Continuity Checkpoint CLI](https://github.com/jsibitoye/continuity-checkpoint-cli)

## Research and internet policy

**ICANN85 Fellow** · [ICANN’s DNS root key report](https://itp.cdn.icann.org/en/files/domain-name-system-dns-engineering/summary-report-proposed-root-ksk-algorithm-rollover-04-05-2026-en.pdf#page=9) cites my recommendation to monitor validation failures and fallback behavior during the transition between signing algorithms.

[11 papers and preprints](https://github.com/jsibitoye/jsibitoye/blob/main/profile/work.md#papers) · [6 ICANN consultations](https://github.com/jsibitoye/jsibitoye/blob/main/profile/work.md#internet-governance) · [Credentials](https://jsibitoye-portfolio.onrender.com/credentials/)

---

**[Portfolio](https://jsibitoye-portfolio.onrender.com/)** &nbsp; · &nbsp; [LinkedIn](https://www.linkedin.com/in/jsibitoye/) &nbsp; · &nbsp; [Contact](https://jsibitoye-portfolio.onrender.com/#contact)

<!--
This repository also contains the Hugo portfolio.
Local development: pnpm install, then pnpm dev
Production checks: pnpm build, then pnpm run search:index
-->
