import { useLang } from "../i18n.jsx";
import {
  ArrowLink,
  CtaBand,
  IconArrow,
  PageHero,
  Reveal,
  SectionHead,
} from "../components/ui.jsx";

const ISSUES = ["1", "2", "3", "4", "5"];
const AREAS = ["1", "2", "3", "4", "5", "6"];
const APPROACH = ["1", "2", "3"];

export default function Work() {
  const { t } = useLang();

  return (
    <>
      <PageHero title={t("work.title")} lead={t("work.lead")} />

      <section className="section">
        <div className="container">
          <SectionHead title={t("issues.title")} sub={t("issues.sub")} />
          <ol className="issue-list">
            {ISSUES.map((n, i) => (
              <Reveal as="li" className="issue" key={n} delay={i * 0.04}>
                <span className="row-num" aria-hidden="true">
                  0{n}
                </span>
                <div className="issue-body">
                  <h3>{t(`is${n}t`)}</h3>
                  <div className="issue-cols">
                    <p>
                      <span className="lbl">{t("issue.problem")}</span>
                      <span>{t(`is${n}p`)}</span>
                    </p>
                    <p className="issue-resolve">
                      <span className="lbl">{t("issue.resolve")}</span>
                      <span>{t(`is${n}s`)}</span>
                    </p>
                  </div>
                </div>
                <span className="issue-mark" aria-hidden="true" />
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <SectionHead title={t("work.areasTitle")} />
          <ol className="rows">
            {AREAS.map((n, i) => (
              <Reveal as="li" className="row" key={n} delay={i * 0.04}>
                <span className="row-num" aria-hidden="true">
                  0{n}
                </span>
                <div className="row-body">
                  <h3>{t(`a${n}t`)}</h3>
                  <p>{t(`a${n}d`)}</p>
                </div>
                <span className="row-arrow" aria-hidden="true">
                  <IconArrow size={20} />
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title={t("work.approachTitle")} />
          <ol className="approach-grid">
            {APPROACH.map((n, i) => (
              <Reveal as="li" className="approach-card" key={n} delay={i * 0.08}>
                <span className="approach-num" aria-hidden="true">
                  0{n}
                </span>
                <h3>{t(`ap${n}t`)}</h3>
                <p>{t(`ap${n}d`)}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="note">
            <p>{t("work.note")}</p>
            <ArrowLink to="/updates">{t("nav.updates")}</ArrowLink>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
