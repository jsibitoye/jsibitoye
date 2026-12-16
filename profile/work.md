[← Profile](https://github.com/jsibitoye) · [Contributions](./contributions.md) · [Code reviews](./reviews.md)

# Engineering and research

[Security tools](#security-tools) · [Fraud research](#fraud-research) · [Applications](#applications) · [Papers](#papers) · [Public service](#public-service) · [Background](#background) · [Certifications](#certifications)

## Security tools

**[Trail](https://jsibitoye-portfolio.onrender.com/projects/account-abuse-monitor/) · Account investigations**  
I built an event collector and a separate check that searches Splunk for the full event. In a supervised pilot, I traced 20 synthetic operations through the system. I also stopped the relay and verified that a queued event reached Splunk after restart. [Evaluation guide](https://jsibitoye-portfolio.onrender.com/research/trail-evaluation-guide.md) · [Design note](https://jsibitoye-portfolio.onrender.com/notes/delivery-is-not-confirmation/)

**[Evidence Handoff](https://evidence-handoff.onrender.com/) · Everyday security and file integrity**  
I built six browser tools to inspect a file, compare two copies, check a message, inspect a link or QR code, look up an IP address and verify evidence packages. Try the sample invoices to see what changed. Advanced verification supports SHA-256 manifests and BagIt packages.

**[Continuity Checkpoint CLI](https://github.com/jsibitoye/continuity-checkpoint-cli) · Recovery**  
This Linux utility preserves files, permissions and the decisions that explain them. I recovered two versions of a Python scheduler on a separate runner and checked that each retained its original behavior. [Pilot report](https://github.com/jsibitoye/continuity-checkpoint-cli/blob/main/docs/PILOT_REPORT.md) · [Recovery walkthrough](https://jsibitoye-portfolio.onrender.com/projects/continuity-checkpoint-cli/#continuity-replay)

### Identity and infrastructure

- **[iTechSVC IAM](https://github.com/jsibitoye/ITECHSVC-IAM-APP)** · A Java and Spring Security prototype with OpenID Connect sign-in, role checks and protected reports.
- **[Self-healing networks](https://github.com/jsibitoye/ai-self-healing-networks)** · A Python prototype linking telemetry and anomaly detection to simulated diagnosis and recovery. [SHIELD-RCA](https://github.com/jsibitoye/SHIELD-RCA) explores a related multi-agent design.
- **[AWS landing zone](https://jsibitoye-portfolio.onrender.com/projects/cloud-security-landing-zone/)** · An architecture study of identity boundaries, segmented networks and repeatable deployments.
- **[Zero-trust policy automation](https://jsibitoye-portfolio.onrender.com/projects/zero-trust-policy-automation/)** · A design for adapting access decisions as identity and workload conditions change.
- **[Remote desktop access](https://jsibitoye-portfolio.onrender.com/projects/high-performance-remote-desktop/)** · An architecture study of responsiveness and controlled access for support engineers.

## Fraud research

**[Fraud Intelligence Lab](https://fraud-intelligence-lab.onrender.com/)** asks what an investigation team gains from each additional review. I compare models and simpler rules using the same number of review slots.

- **[Historical card transactions](https://github.com/jsibitoye/cc_fraud_detection/blob/main/reports/independent_ulb_2026_12_05/evaluation.md)** · With 209 reviews per method, CatBoost found 42 of 52 labeled frauds, logistic regression found 40 and ranking by amount found one.
- **[Simulated transactions](https://github.com/jsibitoye/cc_fraud_detection/blob/main/reports/handbook_2026_12_05/evaluation.md)** · Over 43 simulated days at 50 reviews per day, a random forest using prior history identified 1,025 fraud labels. Ranking by amount identified 875.

For each experiment, I count how many labeled fraud cases fall within the review budget.

[Source code](https://github.com/jsibitoye/cc_fraud_detection) · [Reproduce the results](https://github.com/jsibitoye/cc_fraud_detection/blob/main/docs/research/reproduction.md) · [Review workbench](https://github.com/jsibitoye/cc_fraud_detection/tree/main/reviewer_app) · [Manuscripts](https://github.com/jsibitoye/cc_fraud_detection/tree/main/publication_package)

## Applications

- **[iTechSVC](https://jsibitoye-portfolio.onrender.com/projects/itechsvc/)** · A service site for clients planning on-site network and technology work.
- **[LearnEhow FieldOps](https://jsibitoye-portfolio.onrender.com/projects/learnehow-fieldops/)** · Work order checklists and field guides for technicians. [How I plan a closeout](https://jsibitoye-portfolio.onrender.com/notes/prepare-the-closeout-first/)
- **[Mariveno](https://jsibitoye-portfolio.onrender.com/projects/mariveno/)** · An event planner for guest lists, RSVPs, seating, budgets and documents.
- **[David Medical Center](https://jsibitoye-portfolio.onrender.com/projects/david-medical-center/)** · An appointment scheduling application with staff calendars and patient communication workflows.
- **[RoleAxis](https://github.com/jsibitoye/RoleAxis)** · A prototype for organizing credentials and supporting documents into review packages.

[Project gallery](https://jsibitoye-portfolio.onrender.com/projects/) · [All public, non-fork repositories](https://github.com/search?q=user%3Ajsibitoye+is%3Apublic+fork%3Afalse&type=repositories)

## Papers

My research spans fraud detection, network recovery and privacy. [ResearchGate lists more than 250 citations](https://www.researchgate.net/profile/Joshua-Ibitoye-2). The 11 works below include journal articles and a preprint.

[Research center](https://jsibitoye-portfolio.onrender.com/research/#publications) · [Google Scholar](https://scholar.google.com/citations?user=1iou2DEAAAAJ) · [ResearchGate](https://www.researchgate.net/profile/Joshua-Ibitoye-2) · [ORCID](https://orcid.org/0009-0006-2355-5166)

### Security, finance and infrastructure

- [Multi-agent fraud surveillance for cross-border payments](https://ijrpr.com/uploads/V6ISSUE6/IJRPR48953.pdf)
- [Zero-trust cloud policy for critical sectors](https://ijsea.com/archive/volume12/issue12/IJSEA12121019.pdf)
- [Self-healing networks for threat detection and recovery](https://gjeta.com/content/self-healing-ai-driven-networks-automated-cyber-threat-detection-and-recovery)
- [Threat modeling across cyber, land, air and maritime domains](https://ijarpr.com/uploads/V2ISSUE6/IJARPR0625.pdf)
- [Cloud networking for smart grids and critical infrastructure](https://ijcat.com/archieve/volume7/issue12/ijcatr07121012.pdf)
- [Root-cause analysis for cyber recovery](https://ijetrm.com/issue/?volume=December~2022#:~:text=SELF-HEALING%20NETWORKS%20USING%20AI-DRIVEN) · With Ebenezer Fatanmi
- [Multi-agent recovery in cloud and edge environments](https://www.researchgate.net/publication/394808942_Preprint_Self-Healing_Cyber_Networks_with_Multi-Agent_AI_End-to-End_Root-Cause_Analysis_and_Autonomous_Recovery_in_Cloud-Edge_Environments) · Preprint
- [AI-enabled threats and national security](https://cognexus.wenjibrapress.org/index.php/cn/article/view/178) · With Ebenezer Fatanmi

### Privacy and health information systems

- [Privacy-preserving contact tracing and pandemic response](https://ijetrm.com/issues/files/Oct-2020-02-1759390177-DEC202017.pdf)
- [Information technology and health](https://www.researchgate.net/publication/394964895_Information_technology_and_Health_the_Way_forward) · With Ebenezer Fatanmi
- [Health preparedness and disparities](https://www.researchgate.net/publication/394964958_The_Role_of_Information_Technology_in_Strengthening_Public_Health_Preparedness_and_Reducing_Health_Disparities) · With Ebenezer Fatanmi

## Public service

### Internet governance

ICANN [selected me for its ICANN85 Fellowship](https://www.icann.org/en/system/files/files/icann85-fellowship-program-post-meeting-report-12mar26-en.pdf#page=30) from a pool of [319 applicants for 40 places](https://www.icann.org/en/system/files/files/icann85-fellowship-program-post-meeting-report-12mar26-en.pdf#page=8). I contributed to six public consultations.

**DNS root key rollover** · I [recommended monitoring validation failures and fallback patterns](https://www.icann.org/en/public-comment/proceeding/proposed-root-ksk-algorithm-rollover-03-02-2026/submissions/ibitoye-joshua-28-03-2026) while operators use both signing algorithms. [Section 3.8 of ICANN’s report](https://itp.cdn.icann.org/en/files/domain-name-system-dns-engineering/summary-report-proposed-root-ksk-algorithm-rollover-04-05-2026-en.pdf#page=9) cites my comment and discusses monitoring during the transition.

**Internationalized domains and email** · [ICANN’s Universal Acceptance report](https://itp.cdn.icann.org/en/files/ua-ewg/summary-report-draft-guidelines-advancing-ua-adoption-12-05-2026-en.pdf#page=8) cites my recommendations on security checks for domain names and email addresses, measurement and rollout priorities.

**Oversight of ICANN reviews** · I [joined other contributors in requesting progress reports](https://itp.cdn.icann.org/en/files/board/summary-report-standard-bylaws-amendment-transition-article-spec-reviews-20-04-2026-en.pdf#page=3) while ICANN paused formal reviews. The Board [required regular reporting in Resolution 2026.05.03.10](https://www.icann.org/en/board-activities-and-meetings/materials/approved-resolutions-regular-meeting-of-the-icann-board-redacted-03-05-2026-en#:~:text=Resolved%20%282026.05.03.10%29).

### Further public comments

- [How quickly should a revoked credential stop working?](https://www.icann.org/en/public-comment/proceeding/system-for-standardized-accessdisclosure-ssad-supplemental-recommendations-10-11-2026/submissions/ibitoye-joshua-seyi-02-12-2026)
- [How do we verify that a security recommendation reduced risk?](https://www.icann.org/en/public-comment/proceeding/review-of-reviews-second-draft-report-12-11-2026/submissions/ibitoye-joshua-seyi-07-12-2026)
- [When can evaluators use outside evidence in community priority decisions?](https://www.icann.org/en/public-comment/proceeding/draft-evaluation-guide-for-community-priority-evaluation-cpe-draft-evaluation-guide-for-community-priority-evaluation-24-03-2026/submissions/ibitoye-joshua-seyi-28-03-2026)

### Editorial work and speaking

I have served on the editorial teams of [Algora (IJBDS)](https://ijbds.com/index.php/journal/about/editorialTeam) and [CogNexus](https://cognexus.wenjibrapress.org/index.php/cn/about/editorialTeam) and reviewed research for [RSIS International Journals](https://rsis.international/reviewers/mr-joshua-ibitoye/), Computer Fraud & Security and Multiverse Journal. My [professional activities](https://jsibitoye-portfolio.onrender.com/credentials/#community) also include the IEEE Computer Society’s Security and Privacy Technical Community.

I gave a [GARI keynote](https://gariwenjibra.org/global-association-for-research-and-innovation-gari/) on real-time threat detection and recovery. The [Nigeria Technology Awards](https://jsibitoye-portfolio.onrender.com/credentials/#recognition) named me Most Promising Network System Engineer of the Year in 2021.

## Background

I began in network support at NNPC PPMC and software development at Macroware. At RGS Worldwide I worked on Huawei platform rollouts, monitoring and log analysis. I later supported cybersecurity labs at Southeast Missouri State University and client networks at INTECK Innovations.

**Education** · M.S. in Cybersecurity at Southeast Missouri State University, graduate study in Networking and Information Security at the University of Ibadan and a B.Tech. from Ladoke Akintola University of Technology.

### Certifications

- [AWS Certified DevOps Engineer – Professional](https://www.credly.com/badges/09df11d0-fec2-46ad-be31-797fd8b5ccaf)
- [AWS Certified Solutions Architect – Associate](https://www.credly.com/badges/467b2669-b096-4073-ac99-c4a13462bba7)
- [Microsoft Certified Identity and Access Administrator Associate](https://jsibitoye-portfolio.onrender.com/credentials/#microsoft-identity-access-associate)
- [CompTIA Security+](https://www.credly.com/badges/4a0c19bd-5765-4d8b-a73c-dae68d91436c)
- [EC-Council Digital Forensics Essentials](https://jsibitoye-portfolio.onrender.com/credentials/#digital-forensics-essentials)

[Experience](https://jsibitoye-portfolio.onrender.com/experience/) · [Credential records](https://jsibitoye-portfolio.onrender.com/credentials/) · [Technical notes](https://jsibitoye-portfolio.onrender.com/notes/) · [Get in touch](https://jsibitoye-portfolio.onrender.com/#contact)

[Upwork profile](https://www.upwork.com/freelancers/~01cc3033b7e2f1ad4d) · [iTechSVC agency](https://www.upwork.com/agencies/itechsvc/) · [Back to top](#engineering-and-research)
