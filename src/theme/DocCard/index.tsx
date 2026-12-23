import React, {type ComponentType, type ReactNode, type SVGProps} from 'react';
import {
  useDocById,
  findFirstSidebarItemLink,
} from '@docusaurus/plugin-content-docs/client';
import {
  extractLeadingEmoji,
  useDocCardDescriptionCategoryItemsPlural,
} from '@docusaurus/theme-common/internal';
import isInternalUrl from '@docusaurus/isInternalUrl';
import Layout from '@theme/DocCard/Layout';
import {
  HiOutlineAcademicCap,
  HiOutlineBookOpen,
  HiOutlineChartBar,
  HiOutlineChatBubbleLeftRight,
  HiOutlineClipboardDocumentCheck,
  HiOutlineClipboardDocumentList,
  HiOutlineCog6Tooth,
  HiOutlineCpuChip,
  HiOutlineDocumentText,
  HiOutlineGlobeAlt,
  HiOutlineLightBulb,
  HiOutlineLink,
  HiOutlineListBullet,
  HiOutlineMagnifyingGlass,
  HiOutlineMapPin,
  HiOutlineMegaphone,
  HiOutlinePhoto,
  HiOutlinePresentationChartLine,
  HiOutlineQuestionMarkCircle,
  HiOutlineRocketLaunch,
  HiOutlineServerStack,
  HiOutlineCodeBracket,
  HiOutlineWrenchScrewdriver,
} from 'react-icons/hi2';

import type {Props} from '@theme/DocCard';
import type {
  PropSidebarItemCategory,
  PropSidebarItemLink,
} from '@docusaurus/plugin-content-docs';

import styles from './styles.module.css';

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const DOC_ICONS: Record<string, IconComponent> = {
  // On-page
  'on-page/overview': HiOutlineDocumentText,
  'on-page/basic-terms': HiOutlineLightBulb,
  'on-page/titles-and-meta': HiOutlineMagnifyingGlass,
  'on-page/headings-and-content': HiOutlineBookOpen,
  'on-page/images-links-urls': HiOutlinePhoto,
  'on-page/checklist': HiOutlineClipboardDocumentCheck,
  'on-page/tools': HiOutlineWrenchScrewdriver,
  'on-page/exercise': HiOutlineQuestionMarkCircle,

  // Off-page
  'off-page/overview': HiOutlineGlobeAlt,
  'off-page/basic-terms': HiOutlineLightBulb,
  'off-page/backlinks': HiOutlineLink,
  'off-page/outreach-and-pr': HiOutlineMegaphone,
  'off-page/brand-and-local': HiOutlineMapPin,
  'off-page/checklist': HiOutlineClipboardDocumentList,
  'off-page/tools': HiOutlineWrenchScrewdriver,
  'off-page/exercise': HiOutlineQuestionMarkCircle,

  // Technical
  'technical/overview': HiOutlineCog6Tooth,
  'technical/crawling-and-indexing': HiOutlineServerStack,
  'technical/speed-and-cwv': HiOutlineRocketLaunch,
  'technical/structured-data': HiOutlineCodeBracket,
  'technical/checklist': HiOutlineListBullet,
  'technical/exercise': HiOutlineQuestionMarkCircle,

  // Fundamentals
  'fundamentals/what-is-seo': HiOutlineAcademicCap,
  'fundamentals/why-seo-matters': HiOutlineChartBar,
  'fundamentals/how-search-works': HiOutlineCpuChip,
  'fundamentals/seo-vs-channels': HiOutlinePresentationChartLine,
  'fundamentals/exercise': HiOutlineQuestionMarkCircle,

  // Analytics
  'analytics/overview': HiOutlineChartBar,
  'analytics/ga4-basics': HiOutlinePresentationChartLine,
  'analytics/reports-for-seo': HiOutlineClipboardDocumentList,
  'analytics/exercise': HiOutlineQuestionMarkCircle,

  // Examples
  'examples/worked-page': HiOutlineDocumentText,
  'examples/html-templates': HiOutlineCodeBracket,
  'examples/full-audit': HiOutlineClipboardDocumentList,

  // Specialized
  'specialized/overview': HiOutlineMapPin,
  'specialized/local-seo': HiOutlineMapPin,
  'specialized/ecommerce-seo': HiOutlinePresentationChartLine,
  'specialized/international-seo': HiOutlineGlobeAlt,
  'specialized/content-seo': HiOutlineBookOpen,
  'specialized/ai-seo': HiOutlineCpuChip,
  'specialized/checklist': HiOutlineClipboardDocumentCheck,
  'specialized/exercise': HiOutlineQuestionMarkCircle,

  // Interviews
  'interviews/overview': HiOutlineChatBubbleLeftRight,
  'interviews/fundamentals': HiOutlineAcademicCap,
  'interviews/on-page': HiOutlineDocumentText,
  'interviews/off-page': HiOutlineLink,
  'interviews/technical': HiOutlineCog6Tooth,
  'interviews/analytics': HiOutlineChartBar,
  'interviews/local-specialized': HiOutlineMapPin,
  'interviews/tools-and-process': HiOutlineWrenchScrewdriver,
  'interviews/scenarios': HiOutlineLightBulb,
};

function resolveDocId(item: PropSidebarItemLink): string | undefined {
  if (item.docId) {
    return item.docId;
  }
  if (!item.href) {
    return undefined;
  }
  const cleaned = item.href.replace(/^\//, '').replace(/\/$/, '');
  return cleaned || undefined;
}

function getReactIcon(docId?: string): ReactNode | null {
  if (!docId) {
    return null;
  }
  const Icon = DOC_ICONS[docId];
  if (!Icon) {
    return null;
  }
  return <Icon aria-hidden className={styles.icon} />;
}

function getFallbackEmojiIcon(
  item: PropSidebarItemLink | PropSidebarItemCategory,
): string {
  if (item.type === 'category') {
    return '🗃';
  }
  return isInternalUrl(item.href) ? '📄️' : '🔗';
}

function getIconTitleProps(
  item: PropSidebarItemLink | PropSidebarItemCategory,
  docId?: string,
): {icon: ReactNode; title: string} {
  const customIcon = getReactIcon(docId);
  const extracted = extractLeadingEmoji(item.label);

  if (customIcon) {
    return {
      icon: customIcon,
      title: extracted.rest.trim() || item.label,
    };
  }

  const emoji = extracted.emoji ?? getFallbackEmojiIcon(item);
  return {
    icon: emoji,
    title: extracted.rest.trim(),
  };
}

function CardCategory({item}: {item: PropSidebarItemCategory}): ReactNode {
  const href = findFirstSidebarItemLink(item);
  const categoryItemsPlural = useDocCardDescriptionCategoryItemsPlural();

  if (!href) {
    return null;
  }

  return (
    <Layout
      item={item}
      className={item.className}
      href={href}
      description={item.description ?? categoryItemsPlural(item.items.length)}
      {...getIconTitleProps(item)}
    />
  );
}

function CardLink({item}: {item: PropSidebarItemLink}): ReactNode {
  const doc = useDocById(item.docId ?? undefined);
  const docId = resolveDocId(item);

  return (
    <Layout
      item={item}
      className={item.className}
      href={item.href}
      description={item.description ?? doc?.description}
      {...getIconTitleProps(item, docId)}
    />
  );
}

export default function DocCard({item}: Props): ReactNode {
  switch (item.type) {
    case 'link':
      return <CardLink item={item} />;
    case 'category':
      return <CardCategory item={item} />;
    default:
      throw new Error(`unknown item type ${JSON.stringify(item)}`);
  }
}
