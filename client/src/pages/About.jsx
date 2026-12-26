import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useLang } from "../i18n.jsx";
import { CtaBand, PageHero, Reveal, SectionHead } from "../components/ui.jsx";

const FACTS = ["name", "region", "org", "role", "base", "lang"];
const VALUES = ["1", "2", "3", "4"];
const JOURNEY = ["1", "2", "3", "4", "5"];

export default function About() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.85", "end 0.6"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });

  return (
    <>
      <PageHero title={t("about.title")} lead={t("about.lead")} />

      <section className="section">
        <div className="container about-grid">
          <Reveal className="prose">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
          </Reveal>

          <Reveal className="facts-wrap" delay={0.1}>
            <div className="facts-head">
              <img
                className="facts-photo"
                src="/assets/img/ig/profile.jpg"
                alt={t("brand.name")}
                width="72"
                height="72"
                loading="lazy"
              />
              <h2>{t("about.factsTitle")}</h2>
            </div>
            <dl className="facts">
              {FACTS.map((f) => (
                <div className="fact-row" key={f}>
                  <dt>{t(`fact.${f}.l`)}</dt>
                  <dd>{t(`fact.${f}.v`)}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <SectionHead title={t("about.valuesTitle")} />
          <div className="values-grid">
            {VALUES.map((n, i) => (
              <Reveal as="article" className="value" key={n} delay={i * 0.06}>
                <span className="value-num" aria-hidden="true">
                  0{n}
                </span>
                <h3>{t(`v${n}t`)}</h3>
                <p>{t(`v${n}d`)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title={t("about.journeyTitle")} sub={t("about.journeySub")} />
          <div className="timeline-wrap">
            <div className="timeline-rail" aria-hidden="true">
              <motion.span
                className="timeline-fill"
                style={reduce ? { scaleY: 1 } : { scaleY: lineScale }}
              />
            </div>
            <ol className="timeline" ref={timelineRef}>
              {JOURNEY.map((n, i) => (
                <Reveal as="li" key={n} delay={i * 0.04}>
                  <span className="timeline-dot" aria-hidden="true" />
                  <span className="phase" aria-hidden="true">
                    0{n}
                  </span>
                  <h3>{t(`j${n}t`)}</h3>
                  <p>{t(`j${n}d`)}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="quote-band">
        <div className="container quote-inner">
          <span className="quote-mark" aria-hidden="true">
            &ldquo;
          </span>
          <Reveal>
            <blockquote>{t("quote2.text")}</blockquote>
            <cite>{t("quote2.cite")}</cite>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
