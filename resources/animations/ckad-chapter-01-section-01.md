# CKAD — Chapter 1, Section 1.1 animation storyboards

These are proposed designs, not completed animations or additional lessons. Keep the introductory material conceptual; detailed architecture and troubleshooting belong in later chapters.

## 1.1.1 Kubernetes Overview

### CNPC hierarchy

- Proposed runtime export: `cnpc-hierarchy.riv`
- Objective: remember Cluster → Node → Pod → Container as containment, not execution order.
- Begin with the cluster boundary; reveal nodes, then Pods inside a worker node, then containers inside each Pod.
- Highlight the matching term as each layer appears. Keep the entire hierarchy visible at the end.
- Memory aid: Clusters contain. Control planes manage. Nodes host. Pods encapsulate. Containers execute.
- Static fallback: `cnpc-hierarchy.svg` in the lesson images directory.

### Node roles

- Proposed runtime export: `cluster-node-roles.riv`
- Objective: distinguish the control plane (management software), control plane node (host), and worker node (workload host).
- Show the cluster boundary with a control plane node and a worker node. Reveal control plane components as a group, then Pods and containers on the worker.
- Use a labeled, directional management-flow animation as a conceptual illustration, not as a literal direct network connection or full API request sequence.
- End with all labels visible. Explain that dedicated node roles are illustrative and configurations may vary.
- Static fallback: `cluster-node-roles.svg` in the lesson images directory.

## 1.1.2 How Kubernetes Operates

### Desired state and reconciliation

- Proposed runtime export: `desired-state-reconciliation.riv`
- Objective: distinguish desired and current states and explain reconciliation through a managed workload.
- Display a Deployment-managed ReplicaSet with desired replicas = 3 and three running Pods.
- Trigger a Pod deletion; current Pod count falls to 2 while the desired count remains 3.
- Highlight the ReplicaSet controller observing the API and requesting a replacement Pod. Show the new Pod as pending, then running once it is scheduled and its container starts successfully.
- Restore current count to 3. Label the new Pod distinctly; it is not the deleted Pod brought back to life.
- Optional state-machine behavior: a learner initiates deletion, watches reconciliation, and resets the demonstration. Provide a clear description, play/pause controls as appropriate, and a non-animated equivalent.
- Explain that reconciliation works toward desired state; it cannot guarantee successful or instantaneous recovery.

## Remaining introductory pages

| Lesson | Potential visual |
| --- | --- |
| 1.1.3 Why Kubernetes? | Compare manually managed workloads with orchestration; animate repetitive operations only if it clarifies the comparison. |
| 1.1.4 Core Capabilities | Short visual examples of scaling and workload recovery; avoid duplicating the reconciliation lesson. |
| 1.1.5 Real-World Use Cases | Use a simple application example and distinguish when orchestration is useful from when it adds unnecessary complexity. |
| 1.1.6 What Kubernetes Is Not | Distinguish image building, registry storage, CI/CD, and orchestration using a labeled delivery flow. |
| 1.1.7 Summary and Knowledge Assessment | Reuse prior diagrams selectively for independent knowledge checks. |

The remaining ideas are optional; author each lesson first and animate only concepts that benefit from motion.
