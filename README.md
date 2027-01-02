<picture>
  <source media="(max-width: 650px)" srcset="./profile/intro-compact.svg" />
  <img src="./profile/intro.svg" width="100%" alt="Joshua Seyi Ibitoye · Security engineering and applied research" />
</picture>

<p align="center">
  <a href="https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md"><picture><source media="(max-width: 650px)" srcset="./profile/merges-compact.svg" /><img width="32%" src="./profile/merges.svg" alt="67 public pull requests merged, 41 in external repositories and 26 in my own" /></picture></a>
  <a href="https://github.com/jsibitoye/jsibitoye/blob/main/profile/reviews.md"><picture><source media="(max-width: 650px)" srcset="./profile/reviews-compact.svg" /><img width="32%" src="./profile/reviews.svg" alt="217 pull requests reviewed across 106 repositories" /></picture></a>
  <a href="https://www.researchgate.net/profile/Joshua-Ibitoye-2"><picture><source media="(max-width: 650px)" srcset="./profile/citations-compact.svg" /><img width="32%" src="./profile/citations.svg" alt="275+ citations on ResearchGate" /></picture></a>
</p>

## Open-source security

I contributed **[36 merged changes across 25 security projects](https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md#security-tools)**. My work shipped in [ssh-audit](https://github.com/jtesta/ssh-audit/releases/tag/v4.0.0), [gosec](https://github.com/securego/gosec/releases/tag/v2.31.0), [pySigma](https://github.com/SigmaHQ/pySigma/releases/tag/v2.6.0), [its SQLite backend](https://github.com/SigmaHQ/pySigma-backend-sqlite/releases/tag/v2.4.0), EVTX, Protobom Storage, [iLEAPP](https://github.com/abrignoni/iLEAPP/releases/tag/v2026.5.1), [Regipy](https://github.com/mkorman90/regipy/releases/tag/6.6.0) and [Velociraptor](https://github.com/Velocidex/velociraptor/releases/tag/v0.77.5).

**Digital forensics** · [Crush v2027.1.0](https://github.com/kalink0/crush-forensics/releases/tag/v2027.1.0) shipped my [Realm parser fix](https://github.com/kalink0/crush-forensics/pull/248) for Boolean values that shifted by one row and could produce an extra record. The [iLEAPP and ALEAPP maintainer adopted my fix and test database in both tools](https://github.com/abrignoni/iLEAPP/issues/3244#issuecomment-7898379058). [Five LEAPP tools](https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md#leapp-releases) shipped my [evidence path fix](https://github.com/abrignoni/iLEAPP/issues/3201#issuecomment-7914122014) in v2026.5.2.

**Windows forensics** · I fixed an EVTX parser that read some true values as false. The maintainer tested 852 logs and confirmed [341 corrected values](https://github.com/EricZimmerman/evtx/pull/282#issuecomment-7708371784) against a second parser.

**OWASP CycloneDX** · I [fixed a Windows test runner](https://github.com/CycloneDX/specification/pull/1292) that could pass without running a single check. A reviewer [confirmed all 688 bundled checks passed](https://github.com/CycloneDX/specification/pull/1292#pullrequestreview-6445570311) after the fix.

**CISA and CERT/CC** · CISA credited me in [2 CSAF fixes](https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md#cisa). CERT/CC merged my [timestamp validation](https://github.com/CERTCC/SSVC/pull/1285) and [Python packaging](https://github.com/CERTCC/SSVC/pull/1290) fixes.

**ICANN** · My [API review](https://github.com/icann/rst-api-spec/issues/102) identified a missing request body requirement. The author [proposed a fix across nine operations](https://github.com/icann/rst-api-spec/pull/103/files).

**Microsoft** · My [merged MSTICPy fix](https://github.com/microsoft/msticpy/pull/974) restored all 840 distinct values in a network traffic chart that showed only two. My reviews prompted authors to revise [MSTICPy anomaly scoring](https://github.com/microsoft/msticpy/commit/918335961e93c3caf828a0440d3f31dbd172cc96), [incident graphs](https://github.com/microsoft/msticpy/pull/982#issuecomment-8003658631) and [SARIF Tools severity reporting](https://github.com/microsoft/sarif-tools/pull/119#issuecomment-7685977695). I have [6 open PRs across 4 Microsoft projects](https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md#microsoft). A reviewer [approved my Component Detection change](https://github.com/microsoft/component-detection/pull/1915#pullrequestreview-6289985800).

[Merges and releases](https://github.com/jsibitoye/jsibitoye/blob/main/profile/contributions.md) &nbsp; · &nbsp; [97 reviews that prompted changes](https://github.com/jsibitoye/jsibitoye/blob/main/profile/reviews.md)

## Try my projects

**[Fraud Intelligence Lab](https://github.com/jsibitoye/cc_fraud_detection)** · With 209 reviews, CatBoost found **42 of 52** fraud labels in a historical sample. [Raise the budget to 422](https://fraud-intelligence-lab.onrender.com/#compare) and see which model catches up.

**[Continuity Checkpoint CLI](https://github.com/jsibitoye/continuity-checkpoint-cli)** · Both snapshots restored the files and permissions. Only one met the latest requirement. [Compare the recoveries](https://jsibitoye-portfolio.onrender.com/projects/continuity-checkpoint-cli/#continuity-replay) or [run the Linux demo](https://github.com/jsibitoye/continuity-checkpoint-cli#try-a-recovery-without-installing).

**[Trail](https://jsibitoye-portfolio.onrender.com/projects/account-abuse-monitor/)** · I interrupted a relay and verified that account events reached Splunk after restart.

**[Evidence Handoff](https://evidence-handoff.onrender.com/)** · Check files, compare invoices and inspect suspicious links or QR codes before opening them.

[All projects and case studies](https://github.com/jsibitoye/jsibitoye/blob/main/profile/work.md)

## Research and internet policy

**ICANN85 Fellow** · [ICANN’s DNS root key report](https://itp.cdn.icann.org/en/files/domain-name-system-dns-engineering/summary-report-proposed-root-ksk-algorithm-rollover-04-05-2026-en.pdf#page=9) cites my recommendation to monitor validation failures and fallback behavior during the transition between signing algorithms.

[11 papers and preprints](https://github.com/jsibitoye/jsibitoye/blob/main/profile/work.md#papers) · [6 ICANN consultations](https://github.com/jsibitoye/jsibitoye/blob/main/profile/work.md#internet-governance)

## Professional certifications

<p align="center">
  <a href="https://www.credly.com/badges/09df11d0-fec2-46ad-be31-797fd8b5ccaf"><img src="./profile/credentials/aws-devops-professional.png" width="68" alt="AWS Certified DevOps Engineer – Professional" title="AWS Certified DevOps Engineer – Professional on Credly" /></a>
  <a href="https://www.credly.com/badges/467b2669-b096-4073-ac99-c4a13462bba7"><img src="./profile/credentials/aws-solutions-architect-associate.png" width="68" alt="AWS Certified Solutions Architect – Associate" title="AWS Certified Solutions Architect – Associate on Credly" /></a>
  <a href="https://www.credly.com/badges/4a0c19bd-5765-4d8b-a73c-dae68d91436c"><img src="./profile/credentials/comptia-security-plus.png" width="68" alt="CompTIA Security+" title="CompTIA Security+ on Credly" /></a>
</p>

<p align="center">
  <a href="https://www.credly.com/users/jsibitoye">Credly profile</a> · <a href="https://github.com/jsibitoye/jsibitoye/blob/main/profile/work.md#certifications">All 5 certifications</a>
</p>

---

**[Portfolio](https://jsibitoye-portfolio.onrender.com/)** &nbsp; · &nbsp; [LinkedIn](https://www.linkedin.com/in/jsibitoye/) &nbsp; · &nbsp; [Contact](https://jsibitoye-portfolio.onrender.com/#contact)

<!--
This repository also contains the Hugo portfolio.
Local development: pnpm install, then pnpm dev
Production checks: pnpm build, then pnpm run search:index
-->
