import { useLang } from "../i18n.jsx";
import { IconFacebook, IconInstagram, PageHero, Reveal } from "../components/ui.jsx";

const WHY = ["contact.why1", "contact.why2", "contact.why3", "contact.why4"];

export default function Contact() {
  const { t } = useLang();

  return (
    <>
      <PageHero title={t("contact.title")} lead={t("contact.lead")} />

      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="block-title">{t("contact.detailsTitle")}</h2>
          </Reveal>
          <div className="contact-list">
            <Reveal className="contact-item" delay={0.04}>
              <h3>{t("c.phone.l")}</h3>
              <p className="contact-pending">{t("c.phone.v")}</p>
            </Reveal>
            <Reveal className="contact-item" delay={0.08}>
              <h3>{t("c.email.l")}</h3>
              <p className="contact-pending">{t("c.email.v")}</p>
            </Reveal>
            <Reveal className="contact-item" delay={0.12}>
              <h3>{t("c.area.l")}</h3>
              <p>{t("c.area.v")}</p>
            </Reveal>
            <Reveal className="contact-item" delay={0.16}>
              <h3>{t("c.social.l")}</h3>
              <p>{t("c.social.v")}</p>
              <div className="contact-social">
                <a href="https://www.instagram.com/rameshwarkatre/" target="_blank" rel="noopener">
                  <IconInstagram size={17} />
                  <span>Instagram: @rameshwarkatre</span>
                </a>
                <a href="https://www.facebook.com/rameshwar.katre.5/" target="_blank" rel="noopener">
                  <IconFacebook size={17} />
                  <span>Facebook: rameshwar.katre.5</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <h2 className="block-title">{t("contact.whyTitle")}</h2>
          <ul className="why-list">
            {WHY.map((k, i) => (
              <Reveal as="li" key={k} delay={i * 0.05}>
                {t(k)}
              </Reveal>
            ))}
          </ul>
          <p className="note">{t("contact.note")}</p>
        </div>
      </section>
    </>
  );
}
