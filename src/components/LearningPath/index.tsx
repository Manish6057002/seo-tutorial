import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {
  HiOutlineBookOpen,
  HiOutlineChartBar,
  HiOutlineCpuChip,
  HiOutlineLink,
  HiOutlineDocumentText,
  HiOutlineMagnifyingGlass,
  HiOutlineMapPin,
  HiOutlineChatBubbleLeftRight,
} from 'react-icons/hi2';
import styles from './styles.module.css';

const steps = [
  {
    label: 'What Is SEO?',
    to: '/fundamentals/what-is-seo',
    icon: <HiOutlineBookOpen aria-hidden />,
  },
  {
    label: 'Why it matters',
    to: '/fundamentals/why-seo-matters',
    icon: <HiOutlineChartBar aria-hidden />,
  },
  {
    label: 'On-Page',
    to: '/on-page/overview',
    icon: <HiOutlineDocumentText aria-hidden />,
  },
  {
    label: 'Technical',
    to: '/technical/overview',
    icon: <HiOutlineCpuChip aria-hidden />,
  },
  {
    label: 'Off-Page',
    to: '/off-page/overview',
    icon: <HiOutlineLink aria-hidden />,
  },
  {
    label: 'Local & more',
    to: '/specialized/overview',
    icon: <HiOutlineMapPin aria-hidden />,
  },
  {
    label: 'Analytics',
    to: '/analytics/overview',
    icon: <HiOutlineChartBar aria-hidden />,
  },
  {
    label: 'Interviews',
    to: '/interviews/overview',
    icon: <HiOutlineChatBubbleLeftRight aria-hidden />,
  },
  {
    label: 'Preview Lab',
    to: '/seo-preview',
    icon: <HiOutlineMagnifyingGlass aria-hidden />,
  },
  {
    label: 'Crawl Lab',
    to: '/crawl-lab',
    icon: <HiOutlineCpuChip aria-hidden />,
  },
];

export default function LearningPath(): ReactNode {
  return (
    <ol className={styles.path}>
      {steps.map((step, index) => (
        <li key={step.to} className={styles.step}>
          <span className={styles.badge}>{index + 1}</span>
          <Link className={styles.link} to={step.to}>
            <span className={styles.icon}>{step.icon}</span>
            <span>{step.label}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
