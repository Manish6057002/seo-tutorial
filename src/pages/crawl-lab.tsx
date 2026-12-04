import type {ReactNode} from 'react';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import {
  HiOutlineArrowPath,
  HiOutlineBookOpen,
  HiOutlineCheckCircle,
  HiOutlineCog6Tooth,
  HiOutlineExclamationTriangle,
  HiOutlineNoSymbol,
  HiOutlinePlay,
  HiOutlineQueueList,
  HiOutlineForward,
} from 'react-icons/hi2';
import styles from './crawl-lab.module.css';

type PageNode = {
  path: string;
  title: string;
  links: string[];
  inSitemap?: boolean;
  status?: number;
};

const SITE: PageNode[] = [
  {
    path: '/',
    title: 'Home',
    links: ['/blog', '/products', '/about', '/admin'],
    inSitemap: true,
    status: 200,
  },
  {
    path: '/blog',
    title: 'Blog',
    links: ['/blog/seo-basics', '/blog/draft', '/'],
    inSitemap: true,
    status: 200,
  },
  {
    path: '/blog/seo-basics',
    title: 'SEO Basics',
    links: ['/blog', '/products'],
    inSitemap: true,
    status: 200,
  },
  {
    path: '/blog/draft',
    title: 'Draft (noindex page)',
    links: ['/blog'],
    inSitemap: false,
    status: 200,
  },
  {
    path: '/products',
    title: 'Products',
    links: ['/products/shoes', '/cart', '/'],
    inSitemap: true,
    status: 200,
  },
  {
    path: '/products/shoes',
    title: 'Running Shoes',
    links: ['/products', '/cart'],
    inSitemap: true,
    status: 200,
  },
  {
    path: '/about',
    title: 'About',
    links: ['/'],
    inSitemap: true,
    status: 200,
  },
  {
    path: '/admin',
    title: 'Admin',
    links: ['/'],
    inSitemap: false,
    status: 200,
  },
  {
    path: '/cart',
    title: 'Cart',
    links: ['/products'],
    inSitemap: false,
    status: 200,
  },
  {
    path: '/secret',
    title: 'Orphan secret page',
    links: ['/'],
    inSitemap: false,
    status: 200,
  },
];

const DEFAULT_ROBOTS = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /cart

Sitemap: https://example.com/sitemap.xml`;

type LogKind = 'info' | 'crawl' | 'block' | 'queue' | 'done';

type LogItem = {
  id: number;
  kind: LogKind;
  text: string;
};

function parseDisallows(robotsText: string): string[] {
  const lines = robotsText.split(/\r?\n/);
  const rules: string[] = [];
  let inStar = false;
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const lower = line.toLowerCase();
    if (lower.startsWith('user-agent:')) {
      const agent = line.slice(line.indexOf(':') + 1).trim();
      inStar = agent === '*';
      continue;
    }
    if (inStar && lower.startsWith('disallow:')) {
      const value = line.slice(line.indexOf(':') + 1).trim();
      if (value) rules.push(value);
    }
  }
  return rules;
}

function isDisallowed(path: string, disallows: string[]): boolean {
  return disallows.some((rule) => {
    if (rule === '/') return true;
    return path === rule || path.startsWith(rule.endsWith('/') ? rule : `${rule}`);
  });
}

function pageByPath(path: string): PageNode | undefined {
  return SITE.find((p) => p.path === path);
}

export default function CrawlLabPage(): ReactNode {
  const [robotsText, setRobotsText] = useState(DEFAULT_ROBOTS);
  const [useSitemap, setUseSitemap] = useState(true);
  const [queue, setQueue] = useState<string[]>(['/']);
  const [visited, setVisited] = useState<string[]>([]);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [current, setCurrent] = useState<string | null>(null);
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const logId = useRef(0);
  const autoRef = useRef<number | null>(null);

  const disallows = useMemo(() => parseDisallows(robotsText), [robotsText]);

  const pushLog = useCallback((kind: LogKind, text: string) => {
    logId.current += 1;
    setLogs((prev) => [{id: logId.current, kind, text}, ...prev].slice(0, 40));
  }, []);

  const reset = useCallback(() => {
    if (autoRef.current) {
      window.clearInterval(autoRef.current);
      autoRef.current = null;
    }
    setRunning(false);
    setFinished(false);
    setCurrent(null);
    setVisited([]);
    setBlocked([]);
    setLogs([]);
    const start: string[] = ['/'];
    if (useSitemap) {
      for (const page of SITE) {
        if (page.inSitemap && page.path !== '/') start.push(page.path);
      }
    }
    setQueue([...new Set(start)]);
    pushLog(
      'info',
      useSitemap
        ? 'Seeded crawl queue from homepage + sitemap.'
        : 'Seeded crawl queue from homepage only.',
    );
  }, [pushLog, useSitemap]);

  useEffect(() => {
    reset();
    // intentionally re-seed when sitemap toggle changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useSitemap]);

  const stepOnce = useCallback(() => {
    setQueue((prevQueue) => {
      if (prevQueue.length === 0) {
        setFinished(true);
        setCurrent(null);
        setRunning(false);
        if (autoRef.current) {
          window.clearInterval(autoRef.current);
          autoRef.current = null;
        }
        pushLog('done', 'Crawl finished — queue empty.');
        return prevQueue;
      }

      const [next, ...rest] = prevQueue;
      setCurrent(next);

      if (isDisallowed(next, disallows)) {
        setBlocked((b) => (b.includes(next) ? b : [...b, next]));
        pushLog('block', `Blocked by robots.txt: ${next}`);
        return rest;
      }

      if (visited.includes(next)) {
        pushLog('info', `Already visited: ${next}`);
        return rest;
      }

      const page = pageByPath(next);
      if (!page) {
        pushLog('info', `URL not found in demo graph: ${next}`);
        setVisited((v) => [...v, next]);
        return rest;
      }

      setVisited((v) => [...v, next]);
      pushLog(
        'crawl',
        `Crawled ${next} (${page.status ?? 200}) — found ${page.links.length} links`,
      );

      const discovered: string[] = [];
      for (const link of page.links) {
        const seen =
          visited.includes(link) ||
          next === link ||
          rest.includes(link) ||
          discovered.includes(link) ||
          blocked.includes(link);
        if (seen) continue;
        if (isDisallowed(link, disallows)) {
          setBlocked((b) => (b.includes(link) ? b : [...b, link]));
          pushLog('block', `Link discovered but disallowed: ${link}`);
          continue;
        }
        discovered.push(link);
        pushLog('queue', `Queued ${link} (from ${next})`);
      }

      return [...rest, ...discovered];
    });
  }, [blocked, disallows, pushLog, visited]);

  const stopAuto = useCallback(() => {
    setRunning(false);
    if (autoRef.current) {
      window.clearInterval(autoRef.current);
      autoRef.current = null;
    }
  }, []);

  const runAuto = () => {
    if (running) return;
    setRunning(true);
    setFinished(false);
    autoRef.current = window.setInterval(() => {
      stepOnce();
    }, 650);
  };

  useEffect(() => {
    return () => {
      if (autoRef.current) window.clearInterval(autoRef.current);
    };
  }, []);

  useEffect(() => {
    if (running && queue.length === 0 && !current) {
      stopAuto();
      setFinished(true);
    }
  }, [running, queue.length, current, stopAuto]);

  const statusFor = (
    path: string,
  ): 'idle' | 'queued' | 'current' | 'visited' | 'blocked' | 'orphan' => {
    if (blocked.includes(path)) return 'blocked';
    if (current === path) return 'current';
    if (visited.includes(path)) return 'visited';
    if (queue.includes(path)) return 'queued';
    const page = pageByPath(path);
    if (page && !page.inSitemap && path !== '/' && finished) return 'orphan';
    return 'idle';
  };

  return (
    <Layout
      title="Crawl Lab"
      description="Interactive SEO crawler simulator — watch queue, robots.txt blocks, and sitemap seeding.">
      <main className={styles.page}>
        <div className="container">
          <header className={styles.header}>
            <Heading as="h1" className={styles.pageTitle}>
              <HiOutlineCog6Tooth aria-hidden className={styles.titleIcon} />
              Crawl Lab
            </Heading>
            <p className={styles.lead}>
              Run a mini search-engine crawler on a demo site. Step through discovery, edit{' '}
              <code>robots.txt</code>, and see what gets queued, crawled, or blocked. Pair with{' '}
              <Link to="/technical/crawling-and-indexing">Crawling &amp; Indexing</Link>.
            </p>
          </header>

          <div className={styles.grid}>
            <section className={styles.panel} aria-label="Crawler controls">
              <p className={styles.sectionLabel}>
                <HiOutlineQueueList aria-hidden /> Controls
              </p>

              <label className={styles.check}>
                <input
                  type="checkbox"
                  checked={useSitemap}
                  onChange={(e) => setUseSitemap(e.target.checked)}
                />
                Seed queue from XML sitemap (plus homepage)
              </label>

              <label className={styles.label} htmlFor="robots-editor">
                robots.txt
              </label>
              <textarea
                id="robots-editor"
                className={styles.textarea}
                value={robotsText}
                onChange={(e) => setRobotsText(e.target.value)}
                rows={8}
                spellCheck={false}
              />
              <p className={styles.hint}>
                Active Disallow rules: {disallows.length ? disallows.join(', ') : '(none)'}
              </p>

              <div className={styles.actions}>
                <button
                  type="button"
                  className="button button--primary"
                  onClick={stepOnce}
                  disabled={finished && queue.length === 0}>
                  <HiOutlineForward aria-hidden /> Step once
                </button>
                {!running ? (
                  <button type="button" className="button button--secondary" onClick={runAuto}>
                    <HiOutlinePlay aria-hidden /> Auto-crawl
                  </button>
                ) : (
                  <button type="button" className="button button--secondary" onClick={stopAuto}>
                    Pause
                  </button>
                )}
                <button type="button" className="button button--secondary" onClick={reset}>
                  <HiOutlineArrowPath aria-hidden /> Reset
                </button>
                <Link className="button button--secondary" to="/technical/crawling-and-indexing">
                  <HiOutlineBookOpen aria-hidden /> Lesson
                </Link>
              </div>

              <div className={styles.metrics}>
                <div>
                  <span>Queue</span>
                  <strong>{queue.length}</strong>
                </div>
                <div>
                  <span>Crawled</span>
                  <strong>{visited.length}</strong>
                </div>
                <div>
                  <span>Blocked</span>
                  <strong>{blocked.length}</strong>
                </div>
              </div>
            </section>

            <div className={styles.stack}>
              <section className={styles.panel} aria-label="Site graph">
                <p className={styles.sectionLabel}>Demo site graph</p>
                <ul className={styles.graph}>
                  {SITE.map((page) => {
                    const status = statusFor(page.path);
                    return (
                      <li key={page.path} className={`${styles.node} ${styles[status]}`}>
                        <div className={styles.nodeTop}>
                          <code>{page.path}</code>
                          <span className={styles.badge}>{status}</span>
                        </div>
                        <div className={styles.nodeTitle}>{page.title}</div>
                        <div className={styles.nodeMeta}>
                          {page.inSitemap ? 'In sitemap' : 'Not in sitemap'} · links to{' '}
                          {page.links.join(', ')}
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <p className={styles.legend}>
                  <span className={styles.dotQueued} /> queued
                  <span className={styles.dotCurrent} /> current
                  <span className={styles.dotVisited} /> crawled
                  <span className={styles.dotBlocked} /> blocked
                  <span className={styles.dotOrphan} /> missed/orphan
                </p>
              </section>

              <section className={styles.panel} aria-label="Crawl log">
                <p className={styles.sectionLabel}>Crawl log</p>
                {logs.length === 0 ? (
                  <p className={styles.empty}>Press Step once or Auto-crawl to start.</p>
                ) : (
                  <ul className={styles.log}>
                    {logs.map((item) => (
                      <li key={item.id} className={styles[`log_${item.kind}`]}>
                        {item.kind === 'crawl' && <HiOutlineCheckCircle aria-hidden />}
                        {item.kind === 'block' && <HiOutlineNoSymbol aria-hidden />}
                        {item.kind === 'queue' && <HiOutlineQueueList aria-hidden />}
                        {item.kind === 'done' && <HiOutlineCheckCircle aria-hidden />}
                        {item.kind === 'info' && <HiOutlineExclamationTriangle aria-hidden />}
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </div>

          <section className={`${styles.panel} ${styles.takeaways}`}>
            <Heading as="h2">What this teaches</Heading>
            <ul>
              <li>
                Crawlers discover URLs from <strong>links</strong> and optional{' '}
                <strong>sitemaps</strong>.
              </li>
              <li>
                <code>robots.txt</code> Disallow blocks crawling — not a security lock, and not the
                same as <code>noindex</code>.
              </li>
              <li>
                Pages with no internal links and no sitemap entry (like <code>/secret</code>) may
                never be found.
              </li>
              <li>
                Blocking <code>/admin</code> and <code>/cart</code> saves crawl budget on real sites.
              </li>
            </ul>
          </section>
        </div>
      </main>
    </Layout>
  );
}
