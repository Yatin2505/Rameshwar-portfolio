import { Link } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import { IconFacebook, IconInstagram, Mandala } from "./ui.jsx";

const PAGES = [
  { to: "/", key: "nav.home" },
  { to: "/about", key: "nav.about" },
  { to: "/work", key: "nav.work" },
  { to: "/updates", key: "nav.updates" },
  { to: "/media", key: "nav.media" },
  { to: "/contact", key: "nav.contact" },
];

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Mandala className="footer-mandala" />
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link className="brand" to="/" aria-label={t("brand.name")}>
              <span className="brand-mark" aria-hidden="true">
                रा
              </span>
              <span className="brand-text">
                <strong>{t("brand.name")}</strong>
                <small>{t("brand.sub")}</small>
              </span>
            </Link>
            <p>{t("footer.tagline")}</p>
          </div>

          <nav aria-label={t("ui.footerNav")}>
            <p className="foot-title">{t("footer.pages")}</p>
            <ul className="footer-links">
              {PAGES.map((p) => (
                <li key={p.to}>
                  <Link to={p.to}>{t(p.key)}</Link>
                </li>
              ))}
              <li>
                <Link to="/disclaimer">{t("footer.disclaimerLink")}</Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="foot-title">{t("footer.connect")}</p>
            <div className="footer-social">
              <a
                href="https://www.facebook.com/rameshwar.katre.5/"
                target="_blank"
                rel="noopener"
                aria-label="Facebook"
              >
                <IconFacebook />
              </a>
              <a
                href="https://www.instagram.com/rameshwarkatre/"
                target="_blank"
                rel="noopener"
                aria-label="Instagram"
              >
                <IconInstagram />
              </a>
            </div>
            <p className="footer-region">{t("topbar.region")}</p>
          </div>
        </div>

        <p className="footer-disclaimer">
          <span>{t("footer.disclaimer")}</span>
          <Link to="/disclaimer">{t("footer.disclaimerLink")}</Link>
        </p>

        <div className="footer-bottom">
          <span>
            © {year} {t("footer.name")}। {t("footer.rights")}
          </span>
          <span>{t("footer.made")}</span>
        </div>
      </div>
    </footer>
  );
}
