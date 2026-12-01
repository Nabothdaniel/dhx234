import { step } from './step';
import styles from './Steps.module.css';

export interface StepCard {
  readonly title: string;
  readonly body: string;
}

/** Numbered cards that stack on top of one another as the page scrolls. */
export function Steps({ title, steps }: { title: string; steps: readonly StepCard[] }) {
  return (
    <section className={styles.steps}>
      <h2 data-reveal>{title}</h2>
      <ol>
        {steps.map((card, i) => (
          <li key={card.title} style={step(i)}>
            <span aria-hidden>{String(i + 1).padStart(2, '0')}</span>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
