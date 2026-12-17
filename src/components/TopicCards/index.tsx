import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {
  HiOutlineAcademicCap,
  HiOutlineDocumentText,
  HiOutlineGlobeAlt,
  HiOutlineCog6Tooth,
  HiOutlineClipboardDocumentList,
  HiOutlineChartBar,
  HiOutlineMagnifyingGlass,
  HiOutlineCpuChip,
  HiOutlineQuestionMarkCircle,
  HiOutlineMapPin,
  HiOutlineChatBubbleLeftRight,
} from 'react-icons/hi2';
import styles from './styles.module.css';

type Topic = {
  title: string;
  description: string;
  to: string;
  icon: ReactNode;
};

const topics: Topic[] = [
  {
    title: 'Fundamentals',
    description: 'What SEO is, why it matters, benefits, and how search ranking works.',
    to: '/fundamentals/what-is-seo',
    icon: <HiOutlineAcademicCap aria-hidden />,
  },
  {
    title: 'On-Page SEO',
    description: 'Titles, content, headings, images, and internal links that match intent.',
    to: '/on-page/overview',
    icon: <HiOutlineDocumentText aria-hidden />,
  },
  {
    title: 'Off-Page SEO',
    description: 'Backlinks, digital PR, brand mentions, and local trust signals.',
    to: '/off-page/overview',
    icon: <HiOutlineGlobeAlt aria-hidden />,
  },
  {
    title: 'Technical SEO',
    description: 'Crawlability, indexing, Core Web Vitals, and structured data.',
    to: '/technical/overview',
    icon: <HiOutlineCog6Tooth aria-hidden />,
  },
  {
    title: 'Local & Specialized',
    description: 'Local, Ecommerce, International, Content, and AI search SEO.',
    to: '/specialized/overview',
    icon: <HiOutlineMapPin aria-hidden />,
  },
  {
    title: 'Analytics (GA4)',
    description: 'Measure SEO with Google Analytics 4, key events, and Search Console.',
    to: '/analytics/overview',
    icon: <HiOutlineChartBar aria-hidden />,
  },
  {
    title: 'Examples & Checklists',
    description: 'Before/after rewrites, HTML templates, and a full audit flow.',
    to: '/category/examples--checklists',
    icon: <HiOutlineClipboardDocumentList aria-hidden />,
  },
  {
    title: 'Interview Questions',
    description: 'SEO interview Q&A by topic — fundamentals through scenario rounds.',
    to: '/interviews/overview',
    icon: <HiOutlineChatBubbleLeftRight aria-hidden />,
  },
  {
    title: 'Preview Lab',
    description: 'Live Google-style snippet preview for titles and meta descriptions.',
    to: '/seo-preview',
    icon: <HiOutlineMagnifyingGlass aria-hidden />,
  },
  {
    title: 'Crawl Lab',
    description: 'Interactive crawler simulator with robots.txt, queue, and sitemap seeding.',
    to: '/crawl-lab',
    icon: <HiOutlineCpuChip aria-hidden />,
  },
  {
    title: 'On-Page Exercise',
    description: 'MCQ practice on titles, intent, content, and on-page tools.',
    to: '/on-page/exercise',
    icon: <HiOutlineQuestionMarkCircle aria-hidden />,
  },
  {
    title: 'Off-Page Exercise',
    description: 'MCQ practice on backlinks, outreach, and authority building.',
    to: '/off-page/exercise',
    icon: <HiOutlineQuestionMarkCircle aria-hidden />,
  },
];

export default function TopicCards(): ReactNode {
  return (
    <div className={styles.grid}>
      {topics.map((topic) => (
        <Link key={topic.to} className={styles.card} to={topic.to}>
          <span className={styles.icon}>{topic.icon}</span>
          <span className={styles.title}>{topic.title}</span>
          <span className={styles.description}>{topic.description}</span>
        </Link>
      ))}
    </div>
  );
}
