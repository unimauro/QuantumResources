import React from 'react';
import Link from '@docusaurus/Link';
import BrowserOnly from '@docusaurus/BrowserOnly';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Translate, {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import quantumData from '@site/src/data/quantum-data.json';

const FEATURES = [
  {
    id: 'paths',
    icon: '🗺️',
    title: <Translate id="home.feature.paths.title">Learning Paths</Translate>,
    desc: (
      <Translate id="home.feature.paths.desc">
        Four structured roadmaps from your first qubit to fault-tolerant
        computing and quantum AI.
      </Translate>
    ),
    to: '/docs/roadmaps/overview',
  },
  {
    id: 'papers',
    icon: '📄',
    title: <Translate id="home.feature.papers.title">Research Papers</Translate>,
    desc: (
      <Translate id="home.feature.papers.desc">
        A curated reading list of foundational and modern papers with takeaways
        and difficulty levels.
      </Translate>
    ),
    to: '/docs/resources/papers',
  },
  {
    id: 'qml',
    icon: '🧠',
    title: (
      <Translate id="home.feature.qml.title">Quantum Machine Learning</Translate>
    ),
    desc: (
      <Translate id="home.feature.qml.desc">
        Variational circuits, QNNs and hybrid models — with an honest take on
        quantum advantage.
      </Translate>
    ),
    to: '/docs/roadmaps/quantum-ai',
  },
  {
    id: 'frameworks',
    icon: '🧰',
    title: (
      <Translate id="home.feature.frameworks.title">Quantum Frameworks</Translate>
    ),
    desc: (
      <Translate id="home.feature.frameworks.desc">
        Get started with Qiskit, Cirq, PennyLane, Q#, Braket and TensorFlow
        Quantum.
      </Translate>
    ),
    to: '/docs/frameworks/overview',
  },
  {
    id: 'labs',
    icon: '🧪',
    title: <Translate id="home.feature.labs.title">Hands-on Labs</Translate>,
    desc: (
      <Translate id="home.feature.labs.desc">
        Runnable tutorials: RNG, teleportation, Grover, Deutsch–Jozsa and a QML
        classifier.
      </Translate>
    ),
    to: '/docs/labs/overview',
  },
  {
    id: 'practice',
    icon: '🎮',
    title: (
      <Translate id="home.feature.practice.title">
        Practice & Playgrounds
      </Translate>
    ),
    desc: (
      <Translate id="home.feature.practice.desc">
        Run circuits on real QPUs, drag-and-drop simulators, coding challenges,
        hackathons and learning games.
      </Translate>
    ),
    to: '/docs/practice/overview',
  },
  {
    id: 'career',
    icon: '💼',
    title: <Translate id="home.feature.career.title">Career Roadmaps</Translate>,
    desc: (
      <Translate id="home.feature.career.desc">
        Skills, courses, certifications and projects for four quantum career
        tracks.
      </Translate>
    ),
    to: '/docs/career/overview',
  },
  {
    id: 'news',
    icon: '📰',
    title: <Translate id="home.feature.news.title">News & Milestones</Translate>,
    desc: (
      <Translate id="home.feature.news.desc">
        A sourced timeline of 2024–2026 breakthroughs — with an honest take on
        verified vs. vendor-reported claims.
      </Translate>
    ),
    to: '/docs/news/milestones-2025-2026',
  },
  {
    id: 'glossary',
    icon: '📖',
    title: (
      <Translate id="home.feature.glossary.title">Glossary & Ecosystem</Translate>
    ),
    desc: (
      <Translate id="home.feature.glossary.desc">
        Plain-language definitions of key terms and a map of the companies, labs
        and tools building the field.
      </Translate>
    ),
    to: '/docs/reference/glossary',
  },
];

function computeStats() {
  const books = quantumData.books?.length ?? 0;
  const byCat = (cat) =>
    (quantumData.qml_resources ?? []).filter((r) => r.category === cat).length;
  return [
    {
      num: `${books}+`,
      label: translate({id: 'home.stats.books', message: 'Books'}),
    },
    {
      num: '30+',
      label: translate({id: 'home.stats.courses', message: 'Courses'}),
    },
    {
      num: `${byCat('papers') + 6}+`,
      label: translate({id: 'home.stats.papers', message: 'Research Papers'}),
    },
    {
      num: '6',
      label: translate({id: 'home.stats.frameworks', message: 'Frameworks'}),
    },
    {
      num: '5',
      label: translate({id: 'home.stats.labs', message: 'Hands-on Labs'}),
    },
    {
      num: `${byCat('videos')}+`,
      label: translate({id: 'home.stats.videos', message: 'Video Series'}),
    },
  ];
}

function Hero() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className="qr-hero">
      <BrowserOnly>
        {() => {
          const HeroParticles =
            require('@site/src/components/HeroParticles').default;
          return <HeroParticles />;
        }}
      </BrowserOnly>
      <div className="container qr-hero__inner" style={{textAlign: 'center'}}>
        <Heading as="h1" className="qr-hero__title">
          <span className="qr-gradient-text">Quantum Resources</span>
        </Heading>
        <p className="qr-hero__subtitle">{siteConfig.tagline}</p>
        <p className="qr-hero__desc">
          <Translate id="home.hero.desc">
            A free, open and community-driven hub to learn quantum computing —
            from linear algebra and your first qubit to quantum machine
            learning, error correction and real careers. Curated, structured,
            hands-on.
          </Translate>
        </p>
        <div className="qr-buttons">
          <Link className="button button--lg button--quantum" to="/docs/intro">
            <Translate id="home.hero.cta.start">🚀 Start Learning</Translate>
          </Link>
          <Link
            className="button button--lg button--outline button--secondary"
            to="/docs/roadmaps/overview"
            style={{color: '#e6f1ff', borderColor: 'rgba(230,241,255,0.4)'}}>
            <Translate id="home.hero.cta.roadmaps">View Roadmaps</Translate>
          </Link>
        </div>
      </div>
    </header>
  );
}

function Stats() {
  const stats = computeStats();
  return (
    <section className="qr-stats">
      {stats.map((s) => (
        <div className="qr-stat" key={s.label}>
          <div className="qr-stat__num">{s.num}</div>
          <div className="qr-stat__label">{s.label}</div>
        </div>
      ))}
    </section>
  );
}

function Features() {
  return (
    <section className="qr-section">
      <div className="container">
        <Heading as="h2" className="qr-section__title">
          <Translate id="home.features.title">
            Everything you need to learn quantum
          </Translate>
        </Heading>
        <p className="qr-section__subtitle">
          <Translate id="home.features.subtitle">
            One curated hub instead of a hundred scattered tabs.
          </Translate>
        </p>
        <div className="row">
          {FEATURES.map((f) => (
            <div
              className="col col--4"
              key={f.id}
              style={{marginBottom: '1.5rem'}}>
              <Link
                to={f.to}
                className="card padding--lg"
                style={{height: '100%', display: 'block', color: 'inherit'}}>
                <div style={{fontSize: '2.2rem', marginBottom: '0.75rem'}}>
                  {f.icon}
                </div>
                <Heading as="h3" style={{marginBottom: '0.5rem'}}>
                  {f.title}
                </Heading>
                <p style={{opacity: 0.8, marginBottom: 0}}>{f.desc}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Paths() {
  const paths = [
    {
      id: 'beginner',
      emoji: '🌱',
      title: <Translate id="home.path.beginner.title">Beginner</Translate>,
      to: '/docs/roadmaps/beginner',
      items: (
        <Translate id="home.path.beginner.items">
          Linear algebra · Qubits · Quantum gates
        </Translate>
      ),
    },
    {
      id: 'intermediate',
      emoji: '⚙️',
      title: (
        <Translate id="home.path.intermediate.title">Intermediate</Translate>
      ),
      to: '/docs/roadmaps/intermediate',
      items: (
        <Translate id="home.path.intermediate.items">
          Circuits · Algorithms · Error correction
        </Translate>
      ),
    },
    {
      id: 'advanced',
      emoji: '🔬',
      title: <Translate id="home.path.advanced.title">Advanced</Translate>,
      to: '/docs/roadmaps/advanced',
      items: (
        <Translate id="home.path.advanced.items">
          Information theory · Cryptography · Fault tolerance
        </Translate>
      ),
    },
    {
      id: 'quantum-ai',
      emoji: '🤖',
      title: <Translate id="home.path.ai.title">Quantum AI</Translate>,
      to: '/docs/roadmaps/quantum-ai',
      items: (
        <Translate id="home.path.ai.items">
          QML · Variational circuits · Hybrid models
        </Translate>
      ),
    },
  ];
  return (
    <section
      className="qr-section"
      style={{background: 'var(--ifm-background-surface-color)'}}>
      <div className="container">
        <Heading as="h2" className="qr-section__title">
          <Translate id="home.paths.title">Pick your path</Translate>
        </Heading>
        <p className="qr-section__subtitle">
          <Translate id="home.paths.subtitle">
            Structured roadmaps that take you from zero to research-ready.
          </Translate>
        </p>
        <div className="row">
          {paths.map((p) => (
            <div
              className="col col--3"
              key={p.id}
              style={{marginBottom: '1.5rem'}}>
              <Link
                to={p.to}
                className="card padding--lg"
                style={{
                  height: '100%',
                  display: 'block',
                  color: 'inherit',
                  textAlign: 'center',
                }}>
                <div style={{fontSize: '2.5rem'}}>{p.emoji}</div>
                <Heading as="h3">{p.title}</Heading>
                <p style={{opacity: 0.75, fontSize: '0.9rem'}}>{p.items}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="qr-section" style={{textAlign: 'center'}}>
      <div className="container">
        <Heading as="h2" className="qr-section__title">
          <Translate id="home.cta.title">Build something quantum</Translate>
        </Heading>
        <p className="qr-section__subtitle">
          <Translate id="home.cta.subtitle">
            Try an interactive Bloch sphere, run a real quantum circuit, or
            contribute a resource. It's all open source.
          </Translate>
        </p>
        <div className="qr-buttons">
          <Link
            className="button button--lg button--quantum"
            to="/docs/interactive/bloch-sphere">
            <Translate id="home.cta.tools">⚛️ Open Interactive Tools</Translate>
          </Link>
          <Link
            className="button button--lg button--outline button--primary"
            to="https://github.com/unimauro/QuantumResources">
            <Translate id="home.cta.star">⭐ Star on GitHub</Translate>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title} — ${siteConfig.tagline}`}
      description={translate({
        id: 'home.meta.description',
        message:
          'The Ultimate Open Quantum Computing Learning Hub. Free, curated roadmaps, hands-on labs, frameworks, papers and career paths.',
      })}>
      <Hero />
      <main>
        <Stats />
        <Features />
        <Paths />
        <CTA />
      </main>
    </Layout>
  );
}
