import type {ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

/** A tool name with its logo, for use inside tables and text. */
export default function Tool({
  id,
  children,
}: {
  /** Matches a file in static/img/tools/<id>.png */
  id: string;
  children: ReactNode;
}): ReactNode {
  const logo = useBaseUrl(`/img/tools/${id}.png`);

  return (
    <span className={styles.tool}>
      {/* Decorative: the tool name is right beside it. */}
      <img className={styles.logo} src={logo} alt="" width={20} height={20} loading="lazy" />
      {children}
    </span>
  );
}
