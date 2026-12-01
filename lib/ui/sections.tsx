import Link from 'next/link';
import { ArrowLink, Pill, type LinkItem } from './primitives';
import { step } from './step';
import styles from './sections.module.css';

interface StatementProps {
  readonly title: string;
  readonly pill: string;
  readonly hashtag: string;
  readonly body: string;
  readonly number: string;
  readonly image: string;
  readonly card: { readonly logo: string; readonly title: string; readonly link: LinkItem };
  readonly cta: LinkItem;
}

/** Large headline, oversized accent number over a portrait, and a series card. */
export function Statement({ title, pill, hashtag, body, number, image, card, cta }: StatementProps) {
  return (
    <section className={styles.statement}>
      <h2 className={styles.statementTitle} data-reveal>
        {title}
      </h2>
      <div className={styles.statementPill}>
        <Pill>{pill}</Pill>
      </div>
      <p className={styles.body} data-reveal style={step(1)}>
        {body}
      </p>
      <div className={styles.portrait} data-reveal="wipe">
        <span aria-hidden data-reveal="slide" style={step(5)}>
          {number}
        </span>
        <img src={image} alt="" loading="lazy" />
      </div>
      <p className={styles.hashtag}># {hashtag}</p>
      <div className={styles.card} data-reveal style={step(3)}>
        <img src={card.logo} alt="" />
        <ArrowLink {...card.link} />
        <h3>{card.title}</h3>
      </div>
      <div className={styles.statementCta}>
        <ArrowLink {...cta} />
      </div>
    </section>
  );
}

export function LookPair({ looks }: { looks: readonly (LinkItem & { readonly image: string })[] }) {
  return (
    <section className={styles.looks}>
      {looks.map((look, i) => (
        <Link key={look.label} href={look.href}>
          <figure>
            <div className={styles.frame} data-reveal="wipe" style={step(i * 2)}>
              <img src={look.image} alt="" loading="lazy" />
            </div>
            <figcaption>{look.label}</figcaption>
          </figure>
        </Link>
      ))}
    </section>
  );
}

interface CampaignProps {
  readonly image: string;
  readonly number: string;
  readonly cta: LinkItem;
  readonly panel: { readonly title: string; readonly body: string; readonly cta: LinkItem };
}

export function CampaignSplit({ image, number, cta, panel }: CampaignProps) {
  return (
    <section className={styles.campaign}>
      <div className={styles.poster} data-reveal="wipe">
        <img src={image} alt="" loading="lazy" />
        <ArrowLink {...cta} />
        <span aria-hidden data-reveal="slide" style={step(5)}>
          #{number}
        </span>
      </div>
      <div className={styles.blue} data-reveal style={step(2)}>
        <h2>{panel.title}</h2>
        <p>{panel.body}</p>
        <ArrowLink {...panel.cta} />
      </div>
    </section>
  );
}

export function SectionHeading({ title, link }: { title: string; link?: LinkItem }) {
  return (
    <div className={styles.heading} data-reveal>
      <h2>{title}</h2>
      {link && <ArrowLink {...link} />}
    </div>
  );
}

export function Closing({ eyebrow, title, cta }: { eyebrow: string; title: string; cta: LinkItem }) {
  return (
    <section className={styles.closing}>
      <p data-reveal>{eyebrow}</p>
      <h2 data-reveal style={step(1)}>
        {title}
      </h2>
      <div data-reveal style={step(2)}>
        <ArrowLink {...cta} accent />
      </div>
    </section>
  );
}
