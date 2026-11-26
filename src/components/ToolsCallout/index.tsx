import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {
  HiOutlineDocumentText,
  HiOutlineGlobeAlt,
  HiOutlineWrenchScrewdriver,
} from 'react-icons/hi2';
import styles from './styles.module.css';

type ToolsCalloutProps = {
  variant: 'on-page' | 'off-page';
};

const copy = {
  'on-page': {
    title: 'On-Page tools',
    description: 'Search Console, keyword suites, content editors, and crawlers.',
    to: '/on-page/tools',
    icon: <HiOutlineDocumentText aria-hidden />,
  },
  'off-page': {
    title: 'Off-Page tools',
    description: 'Backlink research, outreach CRMs, alerts, and local review tools.',
    to: '/off-page/tools',
    icon: <HiOutlineGlobeAlt aria-hidden />,
  },
};

export default function ToolsCallout({variant}: ToolsCalloutProps): ReactNode {
  const item = copy[variant];
  return (
    <Link className={styles.card} to={item.to}>
      <span className={styles.icon}>{item.icon}</span>
      <span className={styles.body}>
        <span className={styles.kicker}>
          <HiOutlineWrenchScrewdriver aria-hidden /> Tools used for this
        </span>
        <span className={styles.title}>{item.title}</span>
        <span className={styles.description}>{item.description}</span>
      </span>
    </Link>
  );
}
