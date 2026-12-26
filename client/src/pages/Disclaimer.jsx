import { Link } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import { PageHero, Reveal } from "../components/ui.jsx";

const SECTIONS = ["1", "2", "3", "4", "5", "6"];

export default function Disclaimer() {
  const { t } = useLang();

  return (
    <>
      <PageHero title={t("disc.title")} lead={t("disc.lead")} />

      <section className="section">
        <div className="container doc">
          {SECTIONS.map((n, i) => (
            <Reveal as="section" className="doc-section" key={n} delay={i * 0.04}>
              <span className="doc-num" aria-hidden="true">
                0{n}
              </span>
              <div>
                <h2>{t(`disc.s${n}t`)}</h2>
                <p>{t(`disc.s${n}p`)}</p>
                {n === "6" ? (
                  <div className="section-link">
                    <Link className="btn btn-line" to="/contact">
                      {t("nav.contact")}
                    </Link>
                  </div>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
