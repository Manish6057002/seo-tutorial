import type {ReactNode} from 'react';
import {Fragment, useId, useState} from 'react';
import Link from '@docusaurus/Link';
import {HiOutlineChevronDown} from 'react-icons/hi2';
import styles from './styles.module.css';

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: FaqItem[];
  /** Allow multiple panels open at once (default: false) */
  allowMultiple?: boolean;
};

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern =
    /(\*\*\[([^\]]+)\]\(([^)]+)\)\*\*|\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) {
      nodes.push(
        <Fragment key={`t-${key++}`}>{text.slice(last, match.index)}</Fragment>,
      );
    }

    if (match[2] && match[3]) {
      nodes.push(
        <Link key={`l-${key++}`} to={match[3]}>
          <strong>{match[2]}</strong>
        </Link>,
      );
    } else if (match[4]) {
      nodes.push(<strong key={`b-${key++}`}>{match[4]}</strong>);
    } else if (match[5]) {
      nodes.push(<code key={`c-${key++}`}>{match[5]}</code>);
    } else if (match[6] && match[7]) {
      nodes.push(
        <Link key={`a-${key++}`} to={match[7]}>
          {match[6]}
        </Link>,
      );
    }

    last = match.index + match[0].length;
  }

  if (last < text.length) {
    nodes.push(<Fragment key={`t-${key++}`}>{text.slice(last)}</Fragment>);
  }

  return nodes;
}

function renderAnswer(answer: string): ReactNode {
  const paragraphs = answer
    .trim()
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (paragraphs.length <= 1) {
    return <p>{renderInline(answer.trim())}</p>;
  }

  return paragraphs.map((paragraph, index) => (
    <p key={index}>{renderInline(paragraph.replace(/\n/g, " "))}</p>
  ));
}

export default function FaqAccordion({
  items,
  allowMultiple = false,
}: FaqAccordionProps): ReactNode {
  const baseId = useId();
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const toggle = (index: number) => {
    setOpenIndexes((current) => {
      const isOpen = current.includes(index);
      if (allowMultiple) {
        return isOpen ? current.filter((i) => i !== index) : [...current, index];
      }
      return isOpen ? [] : [index];
    });
  };

  return (
    <div className={styles.faq} role="list">
      {items.map((item, index) => {
        const isOpen = openIndexes.includes(index);
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={`${index}-${item.question}`} className={styles.item} role="listitem">
            <h3 className={styles.heading}>
              <button
                id={buttonId}
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}>
                <span className={styles.number} aria-hidden>
                  {index + 1}
                </span>
                <span className={styles.question}>{item.question}</span>
                <HiOutlineChevronDown
                  aria-hidden
                  className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={styles.panel}
              hidden={!isOpen}>
              <div className={styles.answer}>{renderAnswer(item.answer)}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
