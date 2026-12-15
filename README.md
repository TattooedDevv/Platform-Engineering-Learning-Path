# Platform Engineering Learning Path

A free, independent, open-source learning initiative for engineers who want to build practical skills in platform engineering, Linux, Kubernetes, DevOps, and cloud-native infrastructure.

The goal is to build a welcoming community where people can learn, share knowledge, and contribute to accessible technical education, regardless of their experience or certification level.

**Project status: Early development.** The documentation foundation is in place, and the curriculum is being developed incrementally, starting with CKAD. Many learning paths are currently placeholders. Labs, assessments, diagrams, and additional lessons will be introduced as development progresses.

## How we learn

The focus is on understanding how infrastructure works, not just memorizing commands or passing certification exams.

- **Explain it:** Understand the concepts and why they matter.
- **Do it:** Apply the concepts through practical exercises.
- **Troubleshoot it:** Diagnose failures and validate solutions.
- **Defend it:** Explain technical decisions and trade-offs.

Learning materials are intended to combine original lessons, architecture diagrams, hands-on exercises, and realistic engineering scenarios.

## Learning paths

| Certification | Status |
| --- | --- |
| [LFCS — Linux Foundation Certified System Administrator](docs/certifications/lfcs/README.md) | Planned |
| [KCNA — Kubernetes and Cloud Native Associate](docs/certifications/kcna/README.md) | Planned |
| [KCSA — Kubernetes and Cloud Security Associate](docs/certifications/kcsa/README.md) | Planned |
| [CKA — Certified Kubernetes Administrator](docs/certifications/cka/README.md) | Planned |
| [CKAD — Certified Kubernetes Application Developer](docs/certifications/ckad/README.md) | **In progress** |
| [CKS — Certified Kubernetes Security Specialist](docs/certifications/cks/README.md) | Planned |
| [CKNE — Certified Kubernetes Network Engineer](docs/certifications/ckne/README.md) | Planned |
| [PCA — Prometheus Certified Associate](docs/certifications/pca/README.md) | Planned |
| [ICA — Istio Certified Associate](docs/certifications/ica/README.md) | Planned |
| [CCA — Cilium Certified Associate](docs/certifications/cca/README.md) | Planned |
| [CAPA — Certified Argo Project Associate](docs/certifications/capa/README.md) | Planned |
| [CGOA — Certified GitOps Associate](docs/certifications/cgoa/README.md) | Planned |
| [CBA — Certified Backstage Associate](docs/certifications/cba/README.md) | Planned |
| [OTCA — OpenTelemetry Certified Associate](docs/certifications/otca/README.md) | Planned |
| [KCA — Kyverno Certified Associate](docs/certifications/kca/README.md) | Planned |
| [CNPA — Certified Cloud Native Platform Engineering Associate](docs/certifications/cnpa/README.md) | Planned |
| [CNPE — Certified Cloud Native Platform Engineer](docs/certifications/cnpe/README.md) | Planned |
| [KAIA — Kubernetes AI Associate](docs/certifications/kaia/README.md) | Planned (awaiting official release) |
| [CKIE — Certified Kubernetes Inference Engineer](docs/certifications/ckie/README.md) | Planned (awaiting official release) |

**Status guide:** Completed — written, reviewed, and available; In progress — actively being developed; Planned — on the roadmap, not yet in development.

### Current development: CKAD

| Content | Status |
| --- | --- |
| Chapter 1 — Kubernetes Fundamentals | **In progress** |
| Guided labs | Planned |
| Scenario-based labs | Planned |
| Integrated challenges | Planned |
| Knowledge assessments | Planned |

## Planned hands-on labs and assessments

The lab strategy is designed to progress from individual concepts to realistic platform engineering workflows. These are planned formats, not a claim that the labs are already available.

| Lab type | Purpose | Planned placement |
| --- | --- | --- |
| Guided labs | Practice a specific concept with clear instructions and validation steps. | After relevant lessons |
| Scenario-based labs | Solve a realistic engineering problem from requirements, with less step-by-step guidance. | End of chapter |
| Integrated challenges | Combine multiple concepts, diagnose failures, and explain engineering decisions at increasing difficulty. | End of chapter or across chapters |

For example, a learner might first practice deploying a containerized application, then work through a scenario involving an existing full-stack application that needs Kubernetes workloads and services. Later challenges could introduce failed deployments, configuration issues, or CI/CD integration.

[Killercoda](https://killercoda.com/) is the planned platform for browser-based, isolated practice environments where appropriate. Labs will aim to include clear objectives, starting conditions, success criteria, and separate hints or solutions. Assessments will emphasize understanding, implementation, troubleshooting, and reasoning rather than memorization.

## Community and contributions

This project is being built in the open. Learners, engineers, educators, and first-time contributors are welcome to help shape its direction.

You can contribute by suggesting topics or lab scenarios, reviewing technical explanations, reporting errors, improving documentation, or sharing constructive feedback through GitHub issues.

Read the [Contribution Guidelines](CONTRIBUTING.md), [Code of Conduct](CODE_OF_CONDUCT.md), [Governance](GOVERNANCE.md), and [Roadmap](ROADMAP.md) before contributing. No release dates are promised.

## Local development

Use Node.js 22 and npm.

```bash
npm install
npm start
```

Run `npm run build` to validate the static site.

## Independence and license

This project is not affiliated with or endorsed by CNCF or the Linux Foundation. Consult the [official program](https://www.cncf.io/training/kubestronaut/) for eligibility and official certification information. No exam dumps or confidential questions are permitted.

Licensed under [Apache 2.0](LICENSE).
