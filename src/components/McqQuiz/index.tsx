import type {ReactNode} from 'react';
import {useMemo, useState} from 'react';
import {
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineLightBulb,
  HiOutlineXCircle,
} from 'react-icons/hi2';
import styles from './styles.module.css';

export type McqQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

type McqQuizProps = {
  title?: string;
  questions: McqQuestion[];
};

export default function McqQuiz({
  title = 'Practice exercise',
  questions,
}: McqQuizProps): ReactNode {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<Record<string, number | null>>(() =>
    Object.fromEntries(questions.map((q) => [q.id, null])),
  );
  const [showResults, setShowResults] = useState(false);

  const current = questions[step];
  const choice = selected[current.id];
  const isLast = step === questions.length - 1;

  const score = useMemo(() => {
    return questions.reduce((total, question) => {
      return total + (selected[question.id] === question.answerIndex ? 1 : 0);
    }, 0);
  }, [questions, selected]);

  const goNext = () => {
    if (choice === null) {
      return;
    }
    if (isLast) {
      setShowResults(true);
      return;
    }
    setStep((value) => value + 1);
  };

  const goBack = () => {
    if (step === 0) {
      return;
    }
    setStep((value) => value - 1);
  };

  const reset = () => {
    setSelected(Object.fromEntries(questions.map((q) => [q.id, null])));
    setStep(0);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <section className={styles.quiz} aria-label={`${title} results`}>
        <header className={styles.header}>
          <HiOutlineLightBulb aria-hidden className={styles.headerIcon} />
          <div>
            <h2 className={styles.title}>{title} — Results</h2>
            <p className={styles.subtitle}>
              You scored <strong>{score}/{questions.length}</strong>. Review every question below.
            </p>
          </div>
        </header>

        <div className={styles.scoreBanner}>
          Score: <strong>{score}/{questions.length}</strong>
        </div>

        <div className={styles.list}>
          {questions.map((question, index) => {
            const picked = selected[question.id];
            const isCorrect = picked === question.answerIndex;

            return (
              <article key={question.id} className={styles.card}>
                <p className={styles.prompt}>
                  <span className={styles.number}>{index + 1}</span>
                  {question.prompt}
                </p>
                <div className={styles.options}>
                  {question.options.map((option, optionIndex) => {
                    let optionClass = styles.option;
                    if (optionIndex === question.answerIndex) {
                      optionClass += ` ${styles.correct}`;
                    } else if (picked === optionIndex && !isCorrect) {
                      optionClass += ` ${styles.incorrect}`;
                    }

                    return (
                      <div key={option} className={optionClass}>
                        <span>{option}</span>
                      </div>
                    );
                  })}
                </div>
                <p className={`${styles.feedback} ${isCorrect ? styles.good : styles.bad}`}>
                  {isCorrect ? (
                    <HiOutlineCheckCircle aria-hidden />
                  ) : (
                    <HiOutlineXCircle aria-hidden />
                  )}
                  <span>
                    <strong>{isCorrect ? 'Correct.' : 'Not quite.'}</strong> {question.explanation}
                  </span>
                </p>
              </article>
            );
          })}
        </div>

        <div className={styles.actions}>
          <button type="button" className="button button--primary" onClick={reset}>
            Try again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.quiz} aria-label={title}>
      <header className={styles.header}>
        <HiOutlineLightBulb aria-hidden className={styles.headerIcon} />
        <div>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.subtitle}>
            Question {step + 1} of {questions.length} — answer, then continue.
          </p>
        </div>
      </header>

      <div className={styles.progressTrack} aria-hidden>
        <div
          className={styles.progressFill}
          style={{width: `${((step + 1) / questions.length) * 100}%`}}
        />
      </div>

      <article className={styles.card}>
        <p className={styles.prompt}>
          <span className={styles.number}>{step + 1}</span>
          {current.prompt}
        </p>
        <div className={styles.options} role="radiogroup" aria-label={`Question ${step + 1}`}>
          {current.options.map((option, optionIndex) => {
            const checked = choice === optionIndex;
            return (
              <label
                key={option}
                className={`${styles.option} ${checked ? styles.selected : ''}`}>
                <input
                  type="radio"
                  name={current.id}
                  checked={checked}
                  onChange={() =>
                    setSelected((currentSelected) => ({
                      ...currentSelected,
                      [current.id]: optionIndex,
                    }))
                  }
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>
      </article>

      <div className={styles.actions}>
        <button
          type="button"
          className="button button--secondary"
          onClick={goBack}
          disabled={step === 0}>
          <HiOutlineArrowLeft aria-hidden /> Back
        </button>
        <button
          type="button"
          className="button button--primary"
          onClick={goNext}
          disabled={choice === null}>
          {isLast ? 'See results' : 'Next'}
          {!isLast && <HiOutlineArrowRight aria-hidden />}
        </button>
      </div>
    </section>
  );
}
