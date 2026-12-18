---
title: Kubernetes Overview
sidebar_label: 1.1.1 Kubernetes Overview
sidebar_position: 1
---

# Kubernetes Overview

## What is Kubernetes?

Kubernetes, commonly abbreviated as K8s, is an open-source container orchestration platform that automates the deployment, scaling, and management of containerized applications.

Container orchestration refers to the coordination and management of containerized workloads throughout their lifecycle. Rather than requiring engineers to individually deploy, monitor, scale, and recover containers, Kubernetes provides a centralized system for managing many of these responsibilities.

Kubernetes operates within an environment known as a **cluster**. A cluster consists of a control plane and nodes that work together to manage and execute application workloads.

Kubernetes can operate across various infrastructure environments, including physical servers, virtual machines, on-premises data centers, and cloud environments.

## Understanding the Kubernetes Environment

The Kubernetes environment can be understood as a hierarchy, from the entire cluster down to the individual containers that execute application workloads.

| Component | Description |
| --- | --- |
| Cluster | The complete Kubernetes environment in which workloads are managed and executed. |
| Node | A physical or virtual machine that participates in the cluster. |
| Pod | The smallest deployable computing unit in Kubernetes, containing one or more containers. |
| Container | An isolated execution environment that runs an application or application component. |

### Memory Aid: CNPC

**C**lusters **N**eed **P**ods and **C**ontainers.

CNPC stands for **Cluster → Node → Pod → Container**. It describes the structural hierarchy from largest to smallest, rather than an order of operations.

![CNPC hierarchy: a cluster contains nodes, nodes host Pods, Pods contain containers, and containers execute applications.](./images/cnpc-hierarchy.svg)

*Figure 1.1.1 — CNPC: The Kubernetes structural hierarchy.*

CNPC is a memory aid created for the Platform Engineering Learning Path, not official Kubernetes terminology.

## Understanding Node Roles

Nodes in a typical Kubernetes cluster can have different responsibilities.

| Component | Description |
| --- | --- |
| Control plane | A collection of software components responsible for managing the cluster and making orchestration decisions. |
| Control plane node | A physical or virtual machine that hosts control plane components. |
| Worker node | A physical or virtual machine that typically runs application workloads. |

The control plane is not itself a node. It is the collection of management components, while a control plane node is a machine hosting those components.

![Simplified Kubernetes cluster with a control plane node hosting management components and a worker node hosting Pods containing containers.](./images/cluster-node-roles.svg)

*Figure 1.1.2 — Simplified Kubernetes cluster with dedicated node roles.*

This is an illustrative configuration. A cluster can have multiple control plane nodes and worker nodes, and control plane nodes may also run application workloads when configured to allow them.

## Key Takeaways

**Clusters contain. Control planes manage. Nodes host. Pods encapsulate. Containers execute.**

Kubernetes schedules Pods onto eligible nodes, rather than scheduling individual application containers directly. The control plane manages the cluster, and nodes provide the computing environment in which workloads run.

The next page, *How Kubernetes Operates*, will introduce desired state, current state, controllers, and reconciliation.

## Official References

- [Kubernetes Overview](https://kubernetes.io/docs/concepts/overview/)
- [Kubernetes Basics — Creating a Cluster](https://kubernetes.io/docs/tutorials/kubernetes-basics/create-cluster/cluster-intro/)
- [Kubernetes Components](https://kubernetes.io/docs/concepts/overview/components/)
- [Nodes](https://kubernetes.io/docs/concepts/architecture/nodes/)
- [Pods](https://kubernetes.io/docs/concepts/workloads/pods/)
