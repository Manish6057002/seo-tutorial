import type {ReactNode} from 'react';
import {Fragment} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export type InterviewItem = {
  question: string;
  answer: string;
};

type InterviewQAProps = {
  items: InterviewItem[];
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
    <p key={index}>{renderInline(paragraph.replace(/\n/g, ' '))}</p>
  ));
}

export default function InterviewQA({items}: InterviewQAProps): ReactNode {
  return (
    <ol className={styles.list}>
      {items.map((item, index) => (
        <li key={`${index}-${item.question}`} className={styles.item}>
          <div className={styles.header}>
            <span className={styles.number} aria-hidden>
              {index + 1}
            </span>
            <h3 className={styles.question}>{item.question}</h3>
          </div>
          <div className={styles.answer}>{renderAnswer(item.answer)}</div>
        </li>
      ))}
    </ol>
  );
}
