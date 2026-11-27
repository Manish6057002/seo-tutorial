import type {ReactNode, ChangeEvent} from 'react';
import {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import {
  HiOutlineArrowPath,
  HiOutlineBookOpen,
  HiOutlineCheckCircle,
  HiOutlineExclamationTriangle,
  HiOutlineLink,
  HiOutlineMagnifyingGlass,
  HiOutlineShare,
  HiOutlineXCircle,
} from 'react-icons/hi2';
import styles from './seo-preview.module.css';

const DEFAULT_TITLE = 'How to Write Meta Descriptions That Get Clicks (With Examples)';
const DEFAULT_URL = 'https://example.com/blog/meta-descriptions';
const DEFAULT_DESCRIPTION =
  'Learn a simple formula for meta descriptions, see before/after examples, and copy a checklist you can use on every page.';

function truncate(text: string, max: number): string {
  if (text.length <= max) {
    return text;
  }
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

function scoreTitle(title: string): {label: string; tip: string; tone: 'good' | 'warn' | 'bad'} {
  const len = title.trim().length;
  if (!len) {
    return {label: 'Missing', tip: 'Add a unique title with the primary keyword near the front.', tone: 'bad'};
  }
  if (len < 30) {
    return {label: 'Too short', tip: 'Add a benefit or differentiator for better CTR.', tone: 'warn'};
  }
  if (len > 60) {
    return {label: 'May truncate', tip: 'Tighten to roughly 50–60 characters when possible.', tone: 'warn'};
  }
  return {label: 'Looks good', tip: 'Length is in a typical display-friendly range.', tone: 'good'};
}

function scoreDescription(description: string): {
  label: string;
  tip: string;
  tone: 'good' | 'warn' | 'bad';
} {
  const len = description.trim().length;
  if (!len) {
    return {label: 'Missing', tip: 'Write a benefit-led summary with a soft CTA.', tone: 'bad'};
  }
  if (len < 70) {
    return {label: 'Too short', tip: 'Add audience + benefit so the snippet is persuasive.', tone: 'warn'};
  }
  if (len > 160) {
    return {label: 'May truncate', tip: 'Aim for about 140–160 characters.', tone: 'warn'};
  }
  return {label: 'Looks good', tip: 'Length fits common SERP snippet guidance.', tone: 'good'};
}

function ToneIcon({tone}: {tone: 'good' | 'warn' | 'bad'}): ReactNode {
  if (tone === 'good') {
    return <HiOutlineCheckCircle aria-hidden className={styles.toneIcon} />;
  }
  if (tone === 'warn') {
    return <HiOutlineExclamationTriangle aria-hidden className={styles.toneIcon} />;
  }
  return <HiOutlineXCircle aria-hidden className={styles.toneIcon} />;
}

export default function SeoPreviewPage(): ReactNode {
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [url, setUrl] = useState(DEFAULT_URL);
  const [description, setDescription] = useState(DEFAULT_DESCRIPTION);

  const titleScore = useMemo(() => scoreTitle(title), [title]);
  const descriptionScore = useMemo(() => scoreDescription(description), [description]);

  const displayTitle = truncate(title.trim() || 'Untitled page', 60);
  const displayDescription = truncate(
    description.trim() || 'Add a meta description to preview the snippet.',
    160,
  );
  const displayUrl = url.trim() || 'https://example.com/page';
  const displayHost = displayUrl.replace(/^https?:\/\//, '').split('/')[0] || 'example.com';
  const socialTitle = truncate(title.trim() || 'Untitled page', 70);
  const socialDescription = truncate(
    description.trim() || 'Add a description for social previews.',
    120,
  );

  const onTitle = (event: ChangeEvent<HTMLInputElement>) => setTitle(event.target.value);
  const onUrl = (event: ChangeEvent<HTMLInputElement>) => setUrl(event.target.value);
  const onDescription = (event: ChangeEvent<HTMLTextAreaElement>) =>
    setDescription(event.target.value);

  const reset = () => {
    setTitle(DEFAULT_TITLE);
    setUrl(DEFAULT_URL);
    setDescription(DEFAULT_DESCRIPTION);
  };

  return (
    <Layout
      title="SEO Preview Lab"
      description="Interactive SERP and Open Graph / Twitter card previews for titles and meta descriptions.">
      <main className={styles.page}>
        <div className="container">
          <header className={styles.header}>
            <Heading as="h1" className={styles.pageTitle}>
              <HiOutlineMagnifyingGlass aria-hidden className={styles.titleIcon} />
              SEO Preview Lab
            </Heading>
            <p className={styles.lead}>
              Edit a title, URL, and description to preview the search snippet and social cards.
              Pair this with the{' '}
              <Link to="/on-page/titles-and-meta">Titles &amp; Meta</Link> lesson.
            </p>
          </header>

          <div className={styles.grid}>
            <section className={styles.panel} aria-label="Editors">
              <label className={styles.label} htmlFor="seo-title">
                Title tag <span>{title.trim().length} chars</span>
              </label>
              <input
                id="seo-title"
                className={styles.input}
                value={title}
                onChange={onTitle}
                maxLength={120}
                placeholder="Primary keyword — benefit | Brand"
              />
              <p className={`${styles.hint} ${styles[titleScore.tone]}`}>
                <ToneIcon tone={titleScore.tone} />
                <span>
                  <strong>{titleScore.label}.</strong> {titleScore.tip}
                </span>
              </p>

              <label className={styles.label} htmlFor="seo-url">
                <HiOutlineLink aria-hidden /> Display URL
              </label>
              <input
                id="seo-url"
                className={styles.input}
                value={url}
                onChange={onUrl}
                placeholder="https://example.com/path"
              />

              <label className={styles.label} htmlFor="seo-description">
                Meta description <span>{description.trim().length} chars</span>
              </label>
              <textarea
                id="seo-description"
                className={styles.textarea}
                value={description}
                onChange={onDescription}
                maxLength={320}
                rows={5}
                placeholder="Audience + benefit + CTA"
              />
              <p className={`${styles.hint} ${styles[descriptionScore.tone]}`}>
                <ToneIcon tone={descriptionScore.tone} />
                <span>
                  <strong>{descriptionScore.label}.</strong> {descriptionScore.tip}
                </span>
              </p>

              <div className={styles.actions}>
                <button type="button" className="button button--secondary" onClick={reset}>
                  <HiOutlineArrowPath aria-hidden /> Reset example
                </button>
                <Link className="button button--primary" to="/on-page/titles-and-meta">
                  <HiOutlineBookOpen aria-hidden /> Read the lesson
                </Link>
              </div>
            </section>

            <div className={styles.previewStack}>
              <section className={styles.panel} aria-label="SERP preview">
                <p className={styles.previewLabel}>
                  <HiOutlineMagnifyingGlass aria-hidden /> SERP preview
                </p>
                <article className={styles.serp}>
                  <p className={styles.serpUrl}>{displayUrl.replace(/^https?:\/\//, '')}</p>
                  <h2 className={styles.serpTitle}>{displayTitle}</h2>
                  <p className={styles.serpDescription}>{displayDescription}</p>
                </article>
              </section>

              <section className={styles.panel} aria-label="Open Graph preview">
                <p className={styles.previewLabel}>
                  <HiOutlineShare aria-hidden /> Open Graph preview
                </p>
                <article className={styles.ogCard}>
                  <div className={styles.ogImage}>og:image</div>
                  <div className={styles.ogBody}>
                    <p className={styles.ogDomain}>{displayHost.toUpperCase()}</p>
                    <h2 className={styles.ogTitle}>{socialTitle}</h2>
                    <p className={styles.ogDescription}>{socialDescription}</p>
                  </div>
                </article>
              </section>

              <section className={styles.panel} aria-label="Twitter card preview">
                <p className={styles.previewLabel}>
                  <HiOutlineShare aria-hidden /> Twitter card preview
                </p>
                <article className={styles.twitterCard}>
                  <div className={styles.twitterImage}>summary_large_image</div>
                  <div className={styles.twitterBody}>
                    <h2 className={styles.twitterTitle}>{socialTitle}</h2>
                    <p className={styles.twitterDescription}>{socialDescription}</p>
                    <p className={styles.twitterDomain}>{displayHost}</p>
                  </div>
                </article>
              </section>

              <div className={`${styles.panel} ${styles.metricsPanel}`}>
                <div className={styles.metrics}>
                  <div>
                    <span>Title length</span>
                    <strong>{title.trim().length}</strong>
                  </div>
                  <div>
                    <span>Description length</span>
                    <strong>{description.trim().length}</strong>
                  </div>
                  <div>
                    <span>Primary advice</span>
                    <strong>
                      {titleScore.tone === 'good' && descriptionScore.tone === 'good'
                        ? 'Ready to test CTR'
                        : 'Refine before publish'}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
