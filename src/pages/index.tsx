
import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const repositoryUrl =
  'https://github.com/TattooedDevv/Platform-Engineering-Learning-Path';

const groups = [
  {
    title: 'Linux and cloud-native foundations',
    courses: [
      {
        id: 'lfcs',
        name: 'Linux Foundation Certified System Administrator',
        status: 'Planned',
      },
      {
        id: 'kcna',
        name: 'Kubernetes and Cloud Native Associate',
        status: 'Planned',
      },
      {
        id: 'kcsa',
        name: 'Kubernetes and Cloud Security Associate',
        status: 'Planned',
      },
    ],
  },
  {
    title: 'Kubernetes administration, development and security',
    courses: [
      {
        id: 'cka',
        name: 'Certified Kubernetes Administrator',
        status: 'Planned',
      },
      {
        id: 'ckad',
        name: 'Certified Kubernetes Application Developer',
        status: 'In development',
      },
      {
        id: 'cks',
        name: 'Certified Kubernetes Security Specialist',
        status: 'Planned',
      },
      {
        id: 'ckne',
        name: 'Certified Kubernetes Network Engineer',
        status: 'Planned',
      },
    ],
  },
  {
    title: 'Networking and policy',
    courses: [
      {
        id: 'ica',
        name: 'Istio Certified Associate',
        status: 'Planned',
      },
      {
        id: 'cca',
        name: 'Cilium Certified Associate',
        status: 'Planned',
      },
      {
        id: 'kca',
        name: 'Kyverno Certified Associate',
        status: 'Planned',
      },
    ],
  },
  {
    title: 'Observability',
    courses: [
      {
        id: 'pca',
        name: 'Prometheus Certified Associate',
        status: 'Planned',
      },
      {
        id: 'otca',
        name: 'OpenTelemetry Certified Associate',
        status: 'Planned',
      },
    ],
  },
  {
    title: 'GitOps and platform engineering',
    courses: [
      {
        id: 'capa',
        name: 'Certified Argo Project Associate',
        status: 'Planned',
      },
      {
        id: 'cgoa',
        name: 'Certified GitOps Associate',
        status: 'Planned',
      },
      {
        id: 'cba',
        name: 'Certified Backstage Associate',
        status: 'Planned',
      },
      {
        id: 'cnpa',
        name: 'Certified Cloud Native Platform Engineering Associate',
        status: 'Planned',
      },
      {
        id: 'cnpe',
        name: 'Certified Cloud Native Platform Engineer',
        status: 'Planned',
      },
    ],
  },
  {
    title: 'AI infrastructure — upcoming',
    courses: [
      {
        id: 'kaia',
        name: 'Kubernetes AI Associate',
        status: 'Awaiting official release',
      },
      {
        id: 'ckie',
        name: 'Certified Kubernetes Inference Engineer',
        status: 'Awaiting official release',
      },
    ],
  },
];

export default function Home() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const allCourses = groups.flatMap(group => group.courses);

  const totalCourses = allCourses.length;

  const activeCourses = allCourses.filter(
    course => course.status === 'In development'
  ).length;

  const matches = groups
    .map(group => ({
      ...group,
      courses: group.courses.filter(
        course =>
          (filter === 'all' || course.status === filter) &&
          (course.id + ' ' + course.name)
            .toLowerCase()
            .includes(query.trim().toLowerCase())
      ),
    }))
    .filter(group => group.courses.length > 0);

  return (
    <Layout
      title="Cloud-native learning paths"
      description="Free, independent platform engineering and cloud-native education developed in the open."
    >
      <header className="learning-hero">
        <div className="container">
          <p className="hero-eyebrow">
            COMMUNITY-DRIVEN • OPEN SOURCE
          </p>

          <h1>
            Platform Engineering
            <br />
            Learning Path
          </h1>

          <p className="hero-description">
            Build practical platform engineering and cloud-native
            skills through structured lessons, hands-on labs,
            troubleshooting and original assessments.
          </p>

          <div className="hero-actions">
            <Link
              className="button button--primary button--lg"
              to="/docs/introduction"
            >
              Explore the curriculum
            </Link>

            <Link
              className="button button--secondary button--lg"
              href={`${repositoryUrl}/blob/main/CONTRIBUTING.md`}
            >
              Become a contributor
            </Link>
          </div>

          <div className="learning-stats">
            <span>
              <strong>{totalCourses}</strong> certification paths
            </span>
            <span>
              <strong>{activeCourses}</strong> in development
            </span>
            <span>
              <strong>Open</strong> to contributions
            </span>
          </div>
        </div>
      </header>

      <main className="container learning-content">
        <section
          aria-labelledby="start-heading"
          className="start-panel"
        >
          <div>
            <p className="hero-eyebrow">START HERE</p>

            <h2 id="start-heading">
              Begin your Kubernetes journey
            </h2>

            <p>
              Development begins with the Certified Kubernetes
              Application Developer (CKAD) learning path.
              Lessons, diagrams and hands-on labs will be added
              progressively as the curriculum grows.
            </p>
          </div>

          <div className="hero-actions">
            <Link
              className="button button--outline button--primary"
              to="/docs/certifications/ckad/"
            >
              Explore CKAD
            </Link>
          </div>
        </section>

        <section aria-labelledby="catalog-heading">
          <h2 id="catalog-heading">
            Explore certification paths
          </h2>

          <p>
            Explore learning paths across the platform engineering
            and cloud-native ecosystem. Courses are developed
            progressively as part of this open-source project.
          </p>

          <div className="catalog-controls">
            <label>
              Find a certification
              <input
                type="search"
                placeholder="Search by name or acronym"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </label>

            <label>
              Course status
              <select
                value={filter}
                onChange={e => setFilter(e.target.value)}
              >
                <option value="all">All paths</option>
                <option value="In development">In development</option>
                <option value="Planned">Planned</option>
                <option value="Awaiting official release">
                  Awaiting official release
                </option>
              </select>
            </label>
          </div>

          <p role="status" className="catalog-count">
            {matches.reduce(
              (count, group) => count + group.courses.length,
              0
            )}{' '}
            paths shown
          </p>

          {matches.map(group => (
            <section
              key={group.title}
              className="course-category"
            >
              <h3>{group.title}</h3>

              <div className="course-grid">
                {group.courses.map(course => (
                  <Link
                    key={course.id}
                    className="course-card"
                    to={`/docs/certifications/${course.id}/`}
                  >
                    <strong>{course.id.toUpperCase()}</strong>
                    <p>{course.name}</p>
                    <small className="course-status">
                      {course.status}
                    </small>
                    <span className="course-link">
                      View learning path →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}

          {matches.length === 0 && (
            <p>No matching certifications. Try another search.</p>
          )}
        </section>

        <section className="start-panel community-panel">
          <div>
            <h2>Learn together. Build in the open.</h2>

            <p>
              Help develop lessons, labs, diagrams and technical
              reviews. Certification is not required to contribute.
            </p>
          </div>

          <Link
            className="button button--primary"
            href={`${repositoryUrl}/blob/main/CONTRIBUTING.md`}
          >
            Contribution guide
          </Link>
        </section>
      </main>
    </Layout>
  );
}
