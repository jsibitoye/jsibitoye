[← Josh Ibitoye](https://github.com/jsibitoye) &nbsp; / &nbsp; [Open-source contributions](./contributions.md)

# Engineering and research

[Security tools](#security-tools) · [Fraud research](#fraud-research) · [Applications](#applications) · [Papers](#papers) · [Public service](#public-service) · [Background](#background)

## Security tools

**[Trail](https://jsibitoye-portfolio.onrender.com/projects/account-abuse-monitor/) · Account investigations**  
I built an event collector and a separate check that searches Splunk for the full event. In a supervised pilot, I traced 20 synthetic operations through the system. I also stopped the relay and verified that a queued event reached Splunk after restart. [Evaluation guide](https://jsibitoye-portfolio.onrender.com/research/trail-evaluation-guide.md) · [Design note](https://jsibitoye-portfolio.onrender.com/notes/delivery-is-not-confirmation/)

**[Evidence Handoff](https://evidence-handoff.onrender.com/) · File integrity**  
I built a browser tool that compares files with a separate SHA-256 manifest. Try the sample files to see how the tool distinguishes altered and missing evidence. The public demo is for synthetic or shareable files.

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

These experiments measure which cases reached the review queue. They cannot tell us how much money a bank would have saved.

[Source code](https://github.com/jsibitoye/cc_fraud_detection) · [Reproduce the results](https://github.com/jsibitoye/cc_fraud_detection/blob/main/docs/research/reproduction.md) · [Review workbench](https://github.com/jsibitoye/cc_fraud_detection/tree/main/reviewer_app) · [Manuscripts](https://github.com/jsibitoye/cc_fraud_detection/tree/main/publication_package)

## Applications

- **[iTechSVC](https://jsibitoye-portfolio.onrender.com/projects/itechsvc/)** · A service site for clients planning on-site network and technology work.
- **[LearnEhow FieldOps](https://jsibitoye-portfolio.onrender.com/projects/learnehow-fieldops/)** · Work order checklists and field guides for technicians. [How I plan a closeout](https://jsibitoye-portfolio.onrender.com/notes/prepare-the-closeout-first/)
- **[Mariveno](https://jsibitoye-portfolio.onrender.com/projects/mariveno/)** · An event planner for guest lists, RSVPs, seating, budgets and documents.
- **[David Medical Center](https://jsibitoye-portfolio.onrender.com/projects/david-medical-center/)** · An appointment scheduling application with staff calendars and patient communication workflows.
- **[RoleAxis](https://github.com/jsibitoye/RoleAxis)** · A prototype for organizing credentials and supporting documents into review packages.

[Project gallery](https://jsibitoye-portfolio.onrender.com/projects/) · [All public, non-fork repositories](https://github.com/search?q=user%3Ajsibitoye+is%3Apublic+fork%3Afalse&type=repositories)

## Papers

[Research center](https://jsibitoye-portfolio.onrender.com/research/#publications) · [Google Scholar](https://scholar.google.com/citations?user=1iou2DEAAAAJ) · [ResearchGate](https://www.researchgate.net/profile/Joshua-Ibitoye-2) · [ORCID](https://orcid.org/0009-0006-2355-5166)

### Security, finance and infrastructure

- [Multi-agent fraud surveillance for cross-border payments](https://www.researchgate.net/publication/393110173_Multi-Agent_AI_Systems_for_Secure_Transparent_and_Compliant_Fraud_Surveillance_in_Cross-Border_FinTech_Operations)
- [Zero-trust cloud policy for critical sectors](https://www.researchgate.net/publication/396161345_Zero-Trust_Cloud_Security_Architectures_with_AI-Orchestrated_Policy_Enforcement_for_US_Critical_Sectors)
- [Self-healing networks for threat detection and recovery](https://gjeta.com/content/self-healing-ai-driven-networks-automated-cyber-threat-detection-and-recovery)
- [Threat modeling across cyber, land, air and maritime domains](https://www.researchgate.net/publication/393106731_Modeling_Threat_Vectors_in_Real-Time_Using_AI-Enhanced_Surveillance_Analytics_Across_Cyber_Land_Air_and_Maritime_Domains)
- [Cloud networking for smart grids and critical infrastructure](https://www.researchgate.net/publication/396161458_Securing_Smart_Grid_and_Critical_Infrastructure_through_AI-Enhanced_Cloud_Networking)
- [Root-cause analysis for cyber recovery](https://www.researchgate.net/publication/394469593_SELF-HEALING_NETWORKS_USING_AI-DRIVEN_ROOT_CAUSE_ANALYSIS_FOR_CYBER_RECOVERY) · With Ebenezer Fatanmi
- [Multi-agent recovery in cloud and edge environments](https://www.researchgate.net/publication/394808942_Preprint_Self-Healing_Cyber_Networks_with_Multi-Agent_AI_End-to-End_Root-Cause_Analysis_and_Autonomous_Recovery_in_Cloud-Edge_Environments) · Preprint
- [AI-enabled threats and national security](https://www.researchgate.net/publication/395053313_Unmasking_Vulnerabilities_AI-Powered_Cybersecurity_Threats_and_Their_Impact_on_National_Security_Exploring_the_Dual_Role_of_AI_in_Modern_Cybersecurity-_A_Threat_and_a_Shield) · With Ebenezer Fatanmi

### Privacy and health information systems

- [Privacy-preserving contact tracing and pandemic response](https://www.researchgate.net/publication/396161415_AI-DRIVEN_PRIVACY-PRESERVING_CONTACT_TRACING_AND_PANDEMIC_RESPONSE_SYSTEMS_FEDERATED_LEARNING_ZERO-TRUST_ARCHITECTURES_FOR_COVID-19)
- [Information technology and health](https://www.researchgate.net/publication/394964895_Information_technology_and_Health_the_Way_forward) · With Ebenezer Fatanmi
- [Health preparedness and disparities](https://www.researchgate.net/publication/394964958_The_Role_of_Information_Technology_in_Strengthening_Public_Health_Preparedness_and_Reducing_Health_Disparities) · With Ebenezer Fatanmi

## Public service

### Internet governance

As an [ICANN85 Fellow](https://www.icann.org/en/system/files/files/icann85-fellowship-program-post-meeting-report-12mar26-en.pdf#page=30), I focused on DNS security and abuse prevention. My public comments cover the following questions.

- [How quickly should a revoked credential stop working?](https://www.icann.org/en/public-comment/proceeding/system-for-standardized-accessdisclosure-ssad-supplemental-recommendations-10-11-2026/submissions/ibitoye-joshua-seyi-02-12-2026)
- [How do we verify that a security recommendation reduced risk?](https://www.icann.org/en/public-comment/proceeding/review-of-reviews-second-draft-report-12-11-2026/submissions/ibitoye-joshua-seyi-07-12-2026)
- [How should oversight continue during a pause in formal reviews?](https://www.icann.org/en/public-comment/proceeding/standard-bylaws-amendment-transition-article-on-specific-reviews-11-02-2026/submissions/southeast-missouri-state-university-03-04-2026)
- [When can evaluators use outside evidence in community priority decisions?](https://www.icann.org/en/public-comment/proceeding/draft-evaluation-guide-for-community-priority-evaluation-cpe-draft-evaluation-guide-for-community-priority-evaluation-24-03-2026/submissions/ibitoye-joshua-seyi-28-03-2026)
- [What should operators check before the root key signing algorithm changes?](https://www.icann.org/en/public-comment/proceeding/proposed-root-ksk-algorithm-rollover-03-02-2026/submissions/ibitoye-joshua-28-03-2026)

### Editorial work and speaking

I have served on the editorial teams of [Algora (IJBDS)](https://ijbds.com/index.php/journal/about/editorialTeam) and [CogNexus](https://cognexus.wenjibrapress.org/index.php/cn/about/editorialTeam) and reviewed research for [RSIS International Journals](https://rsis.international/reviewers/mr-joshua-ibitoye/), Computer Fraud & Security and Multiverse Journal. My [professional activities](https://jsibitoye-portfolio.onrender.com/credentials/#community) also include the IEEE Computer Society’s Security and Privacy Technical Community.

I gave a [GARI distinguished lecture](https://gariwenjibra.org/global-association-for-research-and-innovation-gari/) on real-time threat detection and recovery. The [Nigeria Technology Awards](https://jsibitoye-portfolio.onrender.com/credentials/#recognition) named me Most Promising Network System Engineer of the Year in 2021.

## Background

My path into security started with network support at NNPC PPMC and software development at Macroware. At RGS Worldwide I worked on Huawei platform rollouts, monitoring and log analysis. I later supported cybersecurity labs at Southeast Missouri State University and client networks at INTECK Innovations.

- **Education** · M.S. in Cybersecurity at Southeast Missouri State University, graduate study in Networking and Information Security at the University of Ibadan and a B.Tech. from Ladoke Akintola University of Technology.
- **Cloud and identity** · AWS Certified DevOps Engineer – Professional, AWS Certified Solutions Architect – Associate and Microsoft Identity and Access Administrator Associate.
- **Security** · CompTIA Security+ and EC-Council Digital Forensics Essentials.

[Experience](https://jsibitoye-portfolio.onrender.com/experience/) · [Credential records](https://jsibitoye-portfolio.onrender.com/credentials/) · [Technical notes](https://jsibitoye-portfolio.onrender.com/notes/) · [Get in touch](https://jsibitoye-portfolio.onrender.com/#contact)
