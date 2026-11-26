import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  to: string;
  description: ReactNode;
  icon: string;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'On-Page SEO',
    to: '/on-page/overview',
    icon: '1',
    description: (
      <>
        Titles, metas, headings, content intent, images, and internal links — with
        checklists you can run on every URL.
      </>
    ),
  },
  {
    title: 'Off-Page SEO',
    to: '/off-page/overview',
    icon: '2',
    description: (
      <>
        Earn authority with quality backlinks, digital PR outreach templates, brand
        mentions, and local trust signals.
      </>
    ),
  },
  {
    title: 'Technical SEO',
    to: '/technical/overview',
    icon: '3',
    description: (
      <>
        Crawlability, indexing, Core Web Vitals, and Schema.org JSON-LD with a
        25-point technical audit checklist.
      </>
    ),
  },
];

function Feature({title, to, description, icon}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <Link className={styles.featureCard} to={to}>
        <div className={styles.icon}>{icon}</div>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </Link>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.sectionIntro}>
          <Heading as="h2">Three pillars, one playbook</Heading>
          <p>Jump into a pillar, then practice snippets in the Preview Lab.</p>
        </div>
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
        <div className={styles.ctaRow}>
          <Link className="button button--primary button--lg" to="/seo-preview">
            Try the SEO Preview Lab
          </Link>
          <Link className="button button--secondary button--lg" to="/examples/worked-page">
            See a before/after example
          </Link>
        </div>
      </div>
    </section>
  );
}
