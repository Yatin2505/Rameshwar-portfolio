import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useContent } from "../api.js";
import { pick, useLang } from "../i18n.jsx";
import {
  ArrowLink,
  CtaBand,
  ErrorState,
  IconArrow,
  IconChevron,
  IconClose,
  IconFacebook,
  IconInstagram,
  LoadingState,
  Magnetic,
  PageHero,
  Reveal,
  SectionHead,
} from "../components/ui.jsx";

const GALLERY_TAGS = ["seva", "youth", "village", "contact"];

export default function Media() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const { data, loading, error, reload } = useContent();
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(-1);
  const closeRef = useRef(null);

  const tags = useMemo(() => {
    if (!data) return [];
    const present = new Set(data.gallery.map((g) => g.tag));
    return GALLERY_TAGS.filter((k) => present.has(k)).map((k) => ({
      key: k,
      label: pick(data.tags[k], lang),
    }));
  }, [data, lang]);

  const items = useMemo(() => {
    if (!data) return [];
    return filter === "all" ? data.gallery : data.gallery.filter((g) => g.tag === filter);
  }, [data, filter]);

  const close = useCallback(() => setActive(-1), []);
  const step = useCallback(
    (dir) => {
      setActive((cur) => {
        if (cur < 0 || !items.length) return cur;
        return (cur + dir + items.length) % items.length;
      });
    },
    [items.length]
  );

  useEffect(() => {
    if (active < 0) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const ig = data?.social?.instagram;
  const fb = data?.social?.facebook;
  const current = active >= 0 ? items[active] : null;

  return (
    <>
      <PageHero title={t("media.title")} lead={t("media.lead")} />

      <section className="section">
        <div className="container">
          <SectionHead title={t("media.socialTitle")} />
          <div className="media-grid">
            <Reveal as="article" className="media-card">
              <span className="media-icon" aria-hidden="true">
                <IconInstagram size={24} />
              </span>
              <h3>Instagram</h3>
              <p className="media-handle">{ig?.handle || "@rameshwarkatre"}</p>
              <p className="media-followers">
                <strong>{ig?.followers || "2,801"}</strong> {t("media.followers")}
              </p>
              <p>{t("media.igDesc")}</p>
              <Magnetic>
                <a
                  className="btn btn-line"
                  href={ig?.url || "https://www.instagram.com/rameshwarkatre/"}
                  target="_blank"
                  rel="noopener"
                >
                  <span>{t("media.igBtn")}</span>
                  <IconArrow size={18} upRight />
                </a>
              </Magnetic>
            </Reveal>

            <Reveal as="article" className="media-card" delay={0.08}>
              <span className="media-icon" aria-hidden="true">
                <IconFacebook size={24} />
              </span>
              <h3>Facebook</h3>
              <p className="media-handle">{fb?.handle || "rameshwar.katre.5"}</p>
              <p className="media-followers">
                <strong>{fb?.followers || "8,000+"}</strong> {t("media.followers")}
              </p>
              <p>{t("media.fbDesc")}</p>
              <Magnetic>
                <a
                  className="btn btn-line"
                  href={fb?.url || "https://www.facebook.com/rameshwar.katre.5/"}
                  target="_blank"
                  rel="noopener"
                >
                  <span>{t("media.fbBtn")}</span>
                  <IconArrow size={18} upRight />
                </a>
              </Magnetic>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <SectionHead title={t("media.pressTitle")} sub={t("media.pressText")} />
          {loading ? <LoadingState /> : null}
          {error ? <ErrorState onRetry={reload} /> : null}
          {data ? (
            <div className="press-grid">
              {data.press.map((p, i) => (
                <Reveal as="article" className="press-card" key={p.id} delay={i * 0.07}>
                  <p className="post-meta">
                    <span className="post-tag">{p.source}</span>
                    <span className="post-date">{lang === "hi" ? p.date : p.dateEn}</span>
                  </p>
                  <h3>{pick(p.title, lang)}</h3>
                  <p>{pick(p.excerpt, lang)}</p>
                  <ArrowLink href={p.url}>{t("ui.readSource")}</ArrowLink>
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title={t("media.galleryTitle")} sub={t("ui.galleryHint")} />

          {data ? (
            <>
              <div className="filter-bar" role="group" aria-label={t("ui.galleryFilters")}>
                <button
                  type="button"
                  className={`filter-btn${filter === "all" ? " active" : ""}`}
                  onClick={() => {
                    setFilter("all");
                    setActive(-1);
                  }}
                  aria-pressed={filter === "all"}
                >
                  {filter === "all" && !reduce ? (
                    <motion.span layoutId="gallery-pill" className="filter-pill" />
                  ) : null}
                  <span>{t("ui.all")}</span>
                </button>
                {tags.map((tag) => (
                  <button
                    type="button"
                    key={tag.key}
                    className={`filter-btn${filter === tag.key ? " active" : ""}`}
                    onClick={() => {
                      setFilter(tag.key);
                      setActive(-1);
                    }}
                    aria-pressed={filter === tag.key}
                  >
                    {filter === tag.key && !reduce ? (
                      <motion.span layoutId="gallery-pill" className="filter-pill" />
                    ) : null}
                    <span>{tag.label}</span>
                  </button>
                ))}
              </div>

              <div className="gallery-grid">
                  {items.map((g, i) => (
                    <motion.figure
                      className={`gallery-item${g.wide ? " wide" : ""}`}
                      key={g.id}
                      initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.35,
                        ease: [0.2, 0.7, 0.2, 1],
                        delay: reduce ? 0 : Math.min(i * 0.05, 0.25),
                      }}
                    >
                      <button
                        type="button"
                        className="gallery-btn"
                        onClick={() => setActive(i)}
                        aria-label={`${pick(g.caption, lang)} — ${t("ui.viewPhoto")}`}
                      >
                        <img src={g.img} alt={pick(g.caption, lang)} loading={i < 3 ? "eager" : "lazy"} />
                        <span className="gallery-overlay" aria-hidden="true">
                          <span className="gallery-overlay-icon">
                            <IconArrow size={18} upRight />
                          </span>
                          <span>{t("ui.viewPhoto")}</span>
                        </span>
                      </button>
                      <figcaption>
                        <span>{pick(g.caption, lang)}</span>
                        {g.credit ? (
                          <small>
                            {t("ui.source")}: {g.credit}
                          </small>
                        ) : null}
                      </figcaption>
                    </motion.figure>
                  ))}
              </div>
            </>
          ) : null}
        </div>
      </section>

      <AnimatePresence>
        {current ? (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={pick(current.caption, lang)}
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={close}
          >
            <motion.div
              className="lightbox-panel"
              initial={reduce ? false : { scale: 0.94, y: 14 }}
              animate={{ scale: 1, y: 0 }}
              exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox-bar">
                <p className="lightbox-count">
                  {active + 1} / {items.length}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  className="lightbox-btn lightbox-close"
                  onClick={close}
                  aria-label={t("ui.closePhoto")}
                >
                  <IconClose />
                </button>
              </div>
              <div className="lightbox-media">
                <img src={current.img} alt={pick(current.caption, lang)} />
              </div>
              <div className="lightbox-foot">
                <div>
                  <p className="lightbox-cap">{pick(current.caption, lang)}</p>
                  {current.credit ? (
                    <p className="lightbox-credit">
                      {t("ui.source")}: {current.credit}
                    </p>
                  ) : null}
                </div>
                <div className="lightbox-nav">
                  <button
                    type="button"
                    className="lightbox-btn"
                    onClick={() => step(-1)}
                    aria-label={t("ui.prev")}
                  >
                    <IconChevron dir="left" />
                  </button>
                  <button
                    type="button"
                    className="lightbox-btn"
                    onClick={() => step(1)}
                    aria-label={t("ui.next")}
                  >
                    <IconChevron dir="right" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <CtaBand />
    </>
  );
}
