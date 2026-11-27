import type {ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

type VisualFigureProps = {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
};

export default function VisualFigure({
  src,
  alt,
  caption,
  credit,
}: VisualFigureProps): ReactNode {
  const imageSrc = useBaseUrl(src);

  return (
    <figure className={styles.figure}>
      <img className={styles.image} src={imageSrc} alt={alt} loading="lazy" />
      {(caption || credit) && (
        <figcaption className={styles.caption}>
          {caption}
          {credit ? <span className={styles.credit}>{credit}</span> : null}
        </figcaption>
      )}
    </figure>
  );
}
