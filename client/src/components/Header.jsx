import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useLang } from "../i18n.jsx";
import { IconArrow, IconClose, IconFacebook, IconInstagram } from "./ui.jsx";

const LINKS = [
  { to: "/", key: "nav.home" },
  { to: "/about", key: "nav.about" },
  { to: "/work", key: "nav.work" },
  { to: "/updates", key: "nav.updates" },
  { to: "/media", key: "nav.media" },
  { to: "/contact", key: "nav.contact" },
];

export default function Header() {
  const { t, lang, toggle } = useLang();
  const location = useLocation();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));

  /* close the mobile menu on navigation */
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  /* lock scroll and close on Escape while the mobile menu is open */
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (to) => (to === "/" ? location.pathname === "/" : location.pathname.startsWith(to));

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-region">{t("topbar.region")}</span>
          <div className="topbar-social">
            <a
              href="https://www.facebook.com/rameshwar.katre.5/"
              target="_blank"
              rel="noopener"
              aria-label="Facebook"
            >
              <IconFacebook size={16} />
            </a>
            <a
              href="https://www.instagram.com/rameshwarkatre/"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
            >
              <IconInstagram size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="nav-wrap">
        <nav className="nav container" aria-label={t("ui.navLabel")}>
          <Link className="brand" to="/" aria-label={t("brand.name")}>
            <span className="brand-mark" aria-hidden="true">
              रा
            </span>
            <span className="brand-text">
              <strong>{t("brand.name")}</strong>
              <small>{t("brand.sub")}</small>
            </span>
          </Link>

          <ul className="nav-links">
            {LINKS.map((l) => (
              <li key={l.to} className="nav-item">
                <Link
                  to={l.to}
                  className={`nav-link${isActive(l.to) ? " active" : ""}`}
                  aria-current={isActive(l.to) ? "page" : undefined}
                >
                  {t(l.key)}
                  {isActive(l.to) ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="nav-underline"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button
              className="lang-btn"
              type="button"
              onClick={toggle}
              aria-label={lang === "hi" ? t("ui.langToEn") : t("ui.langToHi")}
              title={t("ui.langLabel")}
            >
              <span className="lang-track" aria-hidden="true">
                <motion.span
                  className="lang-thumb"
                  animate={{ x: lang === "en" ? "100%" : "0%" }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 30 }}
                />
                <span className={lang === "hi" ? "lang-on" : ""}>हिं</span>
                <span className={lang === "en" ? "lang-on" : ""}>EN</span>
              </span>
            </button>
            <Link className="btn btn-primary nav-cta" to="/contact">
              <span>{t("cta.btn")}</span>
              <IconArrow size={16} />
            </Link>
            <button
              className={`nav-toggle${open ? " open" : ""}`}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? t("ui.closeMenu") : t("ui.menu")}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-menu"
              className="mobile-menu"
              initial={reduce ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <ul className="mobile-links">
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.to}
                    initial={reduce ? false : { opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.3 }}
                  >
                    <Link
                      to={l.to}
                      className={isActive(l.to) ? "active" : ""}
                      aria-current={isActive(l.to) ? "page" : undefined}
                    >
                      {t(l.key)}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mobile-social">
                <a href="https://www.instagram.com/rameshwarkatre/" target="_blank" rel="noopener">
                  <IconInstagram size={16} /> Instagram
                </a>
                <a href="https://www.facebook.com/rameshwar.katre.5/" target="_blank" rel="noopener">
                  <IconFacebook size={16} /> Facebook
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}

export { IconClose };
