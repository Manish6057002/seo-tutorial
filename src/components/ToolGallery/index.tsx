import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

type Tool = {
  name: string;
  use: string;
  url: string;
};

// Each key matches a file in static/img/tools/<key>.png
const TOOLS: Record<string, Tool> = {
  'search-console': {
    name: 'Google Search Console',
    use: 'Queries, clicks, indexing, and linking sites',
    url: 'https://search.google.com/search-console/about',
  },
  'google-analytics': {
    name: 'Google Analytics 4',
    use: 'Landing pages, referral visits, and conversions',
    url: 'https://marketingplatform.google.com/about/analytics/',
  },
  'keyword-planner': {
    name: 'Google Keyword Planner',
    use: 'Keyword ideas and search volume ranges',
    url: 'https://ads.google.com/home/tools/keyword-planner/',
  },
  'google-trends': {
    name: 'Google Trends',
    use: 'Seasonality and rising topics',
    url: 'https://trends.google.com/trends/',
  },
  'rich-results-test': {
    name: 'Rich Results Test',
    use: 'Checks structured data on a page',
    url: 'https://search.google.com/test/rich-results',
  },
  'pagespeed-insights': {
    name: 'PageSpeed Insights',
    use: 'Speed and Core Web Vitals report',
    url: 'https://pagespeed.web.dev/',
  },
  'chrome-devtools': {
    name: 'Chrome DevTools',
    use: 'Inspect titles, headings, and meta tags',
    url: 'https://developer.chrome.com/docs/devtools',
  },
  semrush: {
    name: 'Semrush',
    use: 'Keywords, on-page checks, and backlinks',
    url: 'https://www.semrush.com/',
  },
  ahrefs: {
    name: 'Ahrefs',
    use: 'Keyword research and backlink analysis',
    url: 'https://ahrefs.com/',
  },
  moz: {
    name: 'Moz Pro',
    use: 'Keyword and link metrics',
    url: 'https://moz.com/products/pro',
  },
  surfer: {
    name: 'Surfer SEO',
    use: 'Content editor and outlines',
    url: 'https://surferseo.com/',
  },
  clearscope: {
    name: 'Clearscope',
    use: 'Content grading and topic coverage',
    url: 'https://www.clearscope.io/',
  },
  frase: {
    name: 'Frase',
    use: 'Content briefs and optimization',
    url: 'https://www.frase.io/',
  },
  yoast: {
    name: 'Yoast SEO',
    use: 'WordPress title, meta, and readability help',
    url: 'https://yoast.com/wordpress/plugins/seo/',
  },
  'rank-math': {
    name: 'Rank Math',
    use: 'WordPress SEO plugin',
    url: 'https://rankmath.com/',
  },
  'screaming-frog': {
    name: 'Screaming Frog SEO Spider',
    use: 'Crawls titles, metas, H1s, and duplicates',
    url: 'https://www.screamingfrog.co.uk/seo-spider/',
  },
  sitebulb: {
    name: 'Sitebulb',
    use: 'Visual website audits',
    url: 'https://sitebulb.com/',
  },
  'google-alerts': {
    name: 'Google Alerts',
    use: 'Emails you about new brand mentions',
    url: 'https://www.google.com/alerts',
  },
  'google-business-profile': {
    name: 'Google Business Profile',
    use: 'Your listing on Search and Maps',
    url: 'https://www.google.com/business/',
  },
  'bing-webmaster': {
    name: 'Bing Webmaster Tools',
    use: 'Bing indexing and link data',
    url: 'https://www.bing.com/webmasters/about',
  },
  hunter: {
    name: 'Hunter',
    use: 'Finds and verifies email addresses',
    url: 'https://hunter.io/',
  },
  'wayback-machine': {
    name: 'Wayback Machine',
    use: 'Shows old versions of dead pages',
    url: 'https://web.archive.org/',
  },
  majestic: {
    name: 'Majestic',
    use: 'Backlink index with Trust Flow scores',
    url: 'https://majestic.com/',
  },
  buzzsumo: {
    name: 'BuzzSumo',
    use: 'Popular content and outreach ideas',
    url: 'https://buzzsumo.com/',
  },
  buzzstream: {
    name: 'BuzzStream',
    use: 'Outreach and relationship tracking',
    url: 'https://www.buzzstream.com/',
  },
  pitchbox: {
    name: 'Pitchbox',
    use: 'Outreach campaigns and follow-ups',
    url: 'https://pitchbox.com/',
  },
  apollo: {
    name: 'Apollo',
    use: 'Contact and email discovery',
    url: 'https://www.apollo.io/',
  },
  qwoted: {
    name: 'Qwoted',
    use: 'Connects experts with journalists',
    url: 'https://www.qwoted.com/',
  },
  featured: {
    name: 'Featured',
    use: 'Expert quotes for publications',
    url: 'https://featured.com/',
  },
  brightlocal: {
    name: 'BrightLocal',
    use: 'Citations, local rankings, and reviews',
    url: 'https://www.brightlocal.com/',
  },
  whitespark: {
    name: 'Whitespark',
    use: 'Local citations and rank tracking',
    url: 'https://whitespark.ca/',
  },
  brand24: {
    name: 'Brand24',
    use: 'Brand mention monitoring',
    url: 'https://brand24.com/',
  },
  mention: {
    name: 'Mention',
    use: 'Social and media monitoring',
    url: 'https://mention.com/',
  },
};

function ToolCard({id, tool}: {id: string; tool: Tool}): ReactNode {
  const logo = useBaseUrl(`/img/tools/${id}.png`);

  return (
    <Link className={styles.card} to={tool.url}>
      <span className={styles.tile}>
        <img
          className={styles.logo}
          src={logo}
          alt={`${tool.name} logo`}
          width={40}
          height={40}
          loading="lazy"
        />
      </span>
      <span className={styles.body}>
        <span className={styles.name}>{tool.name}</span>
        <span className={styles.use}>{tool.use}</span>
      </span>
    </Link>
  );
}

export default function ToolGallery({ids}: {ids: string[]}): ReactNode {
  return (
    <div className={styles.grid}>
      {ids.map((id) => (
        <ToolCard key={id} id={id} tool={TOOLS[id]} />
      ))}
    </div>
  );
}
