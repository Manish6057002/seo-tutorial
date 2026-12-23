import type {ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import TOOL_LINKS from './links';
import styles from './styles.module.css';

/** A tool name with its logo, linked to the tool's official page. */
export default function Tool({
  id,
  children,
}: {
  /** Matches static/img/tools/<id>.png and a key in ./links.ts */
  id: string;
  children: ReactNode;
}): ReactNode {
  const logo = useBaseUrl(`/img/tools/${id}.png`);

  return (
    <a className={styles.tool} href={TOOL_LINKS[id]} target="_blank" rel="noopener noreferrer">
      {/* Decorative: the tool name is right beside it. */}
      <img className={styles.logo} src={logo} alt="" width={20} height={20} loading="lazy" />
      {children}
    </a>
  );
}
