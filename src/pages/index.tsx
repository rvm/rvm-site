import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';

import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={styles.hero}>
      <Heading as="h1" className={styles.headline}>
        Cut Rubies with <span className={styles.script}>ease</span>
      </Heading>
      <p className={styles.subtitle}>
        Install, manage, and work with multiple ruby environments from
        interpreters to sets of gems.
      </p>
      <a className={styles.install} href="#install">
        Install RVM
      </a>
    </header>
  );
}

const svgProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const features: {title: string; description: string; icon: ReactNode}[] = [
  {
    title: 'Many rubies',
    description:
      'Install MRI, JRuby, Rubinius and more, and switch between them with a single command.',
    icon: (
      <svg {...svgProps}>
        <path d="M14 7h20l9 10-19 24L5 17z" />
        <path d="M5 17h38M18 17l6 24 6-24M18 17l-4-10M30 17l4-10" />
      </svg>
    ),
  },
  {
    title: 'Isolated gemsets',
    description:
      'Give each project its own set of gems, so versions never collide between applications.',
    icon: (
      <svg {...svgProps}>
        <path d="M19 6h10M21 6v14L9 38a3 3 0 0 0 3 5h24a3 3 0 0 0 3-5L27 20V6" />
        <path d="M14 31h20" />
      </svg>
    ),
  },
  {
    title: 'Per-project environments',
    description:
      'Pin the ruby and gemset of a project in a file, and RVM picks them up when you enter the directory.',
    icon: (
      <svg {...svgProps}>
        <circle cx="24" cy="24" r="6" />
        <circle cx="24" cy="24" r="17" strokeDasharray="4 5" />
        <path d="M38 8l4 6-7 1" />
      </svg>
    ),
  },
];

function WhatIsRvm() {
  return (
    <section className={styles.what}>
      <Heading as="h2">What is RVM?</Heading>
      <p className={styles.lead}>
        RVM lets you deploy each project with its own completely self-contained
        and dedicated environment, from the specific version of ruby, all the
        way down to the precise set of required gems to run your application.
      </p>
      <div className={styles.features}>
        {features.map((feature) => (
          <div key={feature.title} className={styles.feature}>
            <div className={styles.icon}>{feature.icon}</div>
            <Heading as="h3">{feature.title}</Heading>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function QuickInstall() {
  return (
    <section id="install" className={styles.quickInstall}>
      <div className="container">
        <Heading as="h2">Quick install</Heading>
        <p>Install GPG keys:</p>
        <CodeBlock language="bash">
          {`gpg --keyserver keyserver.ubuntu.com --recv-keys 409B6B1796C275462A1703113804BB82D39DC0E3 7D2BAF1CF37B13E2069D6956105BD0E739499BDB`}
        </CodeBlock>
        <p>Install RVM:</p>
        <CodeBlock language="bash">
          {`\\curl -sSL https://get.rvm.io | bash -s stable`}
        </CodeBlock>
        <p>
          Read the full <Link to="/rvm/install">installation guide</Link> or
          jump to <Link to="/rvm/basics">RVM basics</Link>.
        </p>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section className={styles.community}>
      <div className="container">
        <Heading as="h2">Community</Heading>
        <p>
          RVM is maintained by the open source community. Get involved on{' '}
          <a href="https://github.com/rvm/rvm">GitHub</a>, report{' '}
          <a href="https://github.com/rvm/rvm/issues">issues</a>, or contribute
          to the project.
        </p>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Ruby Version Manager"
      description="Ruby Version Manager - Install, manage, and work with multiple Ruby environments">
      <Head>
        <body className="rvm-home" />
      </Head>
      <HomepageHeader />
      <main>
        <WhatIsRvm />
        <QuickInstall />
        <Community />
      </main>
    </Layout>
  );
}
