# Josh Ibitoye

Cloud Security Engineer · DevSecOps · AI Systems · Cybersecurity Researcher

[Portfolio](https://jsibitoye-portfolio.onrender.com) · [LinkedIn](https://www.linkedin.com/in/jsibitoye) · [Google Scholar](https://scholar.google.com/citations?hl=en&user=1iou2DEAAAAJ) · [ResearchGate](https://www.researchgate.net/profile/Joshua-Ibitoye-2)

I build secure, reliable systems at the intersection of cloud architecture, cybersecurity, DevSecOps, and applied AI. My work focuses on infrastructure that is harder to break, easier to observe, and capable of recovering faster when things go wrong.

I am especially interested in AI-assisted threat detection, self-healing networks, digital forensics, zero-trust cloud systems, and secure automation for operational environments.

## What I Work On

- Secure AWS foundations with IAM boundaries, network segmentation, logging, and repeatable deployment patterns.
- DevSecOps pipelines that combine CI/CD, infrastructure as code, container delivery, and security controls.
- AI-assisted security systems for fraud detection, threat modeling, incident response, and cyber recovery.
- Applied cybersecurity research across cloud security, FinTech surveillance, digital forensics, and critical infrastructure.
- Technical consulting through iTechSVC, with a focus on secure systems integration and operational reliability.

## Selected Work

| Project | Focus |
| --- | --- |
| [Self-Healing Network Prototype](https://jsibitoye-portfolio.onrender.com/projects/self-healing-network-prototype/) | Research prototype for anomaly detection, root-cause analysis, and simulated recovery. |
| [Cloud Security Landing Zone](https://jsibitoye-portfolio.onrender.com/projects/cloud-security-landing-zone/) | AWS foundations with identity guardrails, network segmentation, and infrastructure automation. |
| [AI Credit Card Fraud Detection](https://jsibitoye-portfolio.onrender.com/projects/credit-card-fraud-detection/) | Fraud-model experiments on imbalanced synthetic research data. |
| [Zero-Trust Policy Automation](https://jsibitoye-portfolio.onrender.com/projects/zero-trust-policy-automation/) | Adaptive access control, policy orchestration, and cloud workload containment. |
| [Remote Desktop Access](https://jsibitoye-portfolio.onrender.com/projects/high-performance-remote-desktop/) | Secure connectivity and controlled access for distributed technical support. |

## Research

- Multi-agent AI systems for transparent and compliant fraud surveillance in cross-border FinTech operations.
- AI-enhanced threat-vector modeling across cyber, land, air, and maritime domains.
- Zero-trust cloud security architectures with AI-orchestrated policy enforcement.
- Self-healing AI-driven networks for automated cyber threat detection and recovery.
- Privacy-preserving pandemic response systems using federated learning and zero-trust architecture.

[Browse research and publication references](https://jsibitoye-portfolio.onrender.com/publications/).

## Technical Toolbox

**Cloud and DevOps:** AWS, Terraform, Docker, Kubernetes, CodePipeline, CodeBuild, CI/CD, Linux, Windows Server  
**Security:** Zero Trust, IAM, SIEM, IDS/IPS, digital forensics, incident response, threat intelligence, secure networking  
**AI and Data:** Python, PyTorch, TensorFlow, XGBoost, scikit-learn, SageMaker, anomaly detection, generative AI  
**Software:** Go, Java, TypeScript, JavaScript, FastAPI, REST APIs, GitHub Actions, Hugo

## About This Repository

This repository contains my GitHub profile and personal website. The redesigned site is live at **[jsibitoye-portfolio.onrender.com](https://jsibitoye-portfolio.onrender.com)**.

The site uses Hugo Extended 0.150.1, custom templates, CSS, and JavaScript, with self-hosted assets. Render serves the generated static files. There is no application server or database.

Render deploys **`feat/portfolio-redesign`** manually; **Auto-Deploy is off**. After pushing, wait for GitHub Actions to pass, then use **Manual Deploy → Deploy latest commit** in Render and verify the deployment is **Live**. A GitHub push alone does not update the site. Automatic deployment can be enabled later after the Render GitHub integration is authorized for this repository; see the deployment guide. The current site operates independently of a custom domain.

### Development

Use Node.js 22 and the pnpm version pinned in `package.json`:

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Build and check the generated site; the check also requires Python 3:

```bash
pnpm build
pnpm check
```

The check verifies local links and assets, page structure, and safeguards against publishing excluded legacy material or canonical URLs for the unowned domain. It does not verify external websites or replace browser testing.

See [deployment and domain setup](docs/deployment.md) for the actual Render service, release settings, response headers, and domain reconnection steps.

### Content maintenance

Project and publication text lives in `content/projects/` and `content/publications/`. Profile and site settings live in `config/_default/` and the relevant content files.

The original résumé is archived at `docs/archive/resume-legacy.pdf` because it contains conflicting details. It is excluded from the published site. A reconciled, current CV is needed before a résumé download is published again.
