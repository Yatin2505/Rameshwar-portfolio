import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useContent } from "../api.js";
import { formatDate, pick, useLang } from "../i18n.jsx";
import {
  ArrowLink,
  ErrorState,
  IconArrow,
  IconInstagram,
  LoadingState,
  Magnetic,
  PageHero,
  Reveal,
} from "../components/ui.jsx";

export default function Updates() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const { data, loading, error, reload } = useContent();
  const [filter, setFilter] = useState("all");

  const tags = useMemo(() => {
    if (!data) return [];
    const order = ["youth", "seva", "contact", "village"];
    const present = new Set(data.updates.map((u) => u.tag));
    return order.filter((k) => present.has(k)).map((k) => ({ key: k, label: pick(data.tags[k], lang) }));
  }, [data, lang]);

  const visible = useMemo(() => {
    if (!data) return [];
    return filter === "all" ? data.updates : data.updates.filter((u) => u.tag === filter);
  }, [data, filter]);

  return (
    <>
      <PageHero title={t("updates.title")} lead={t("updates.lead")} />

      <section className="section">
        <div className="container">
          <Reveal className="list-head">
            <h2 className="block-title">{t("updates.listTitle")}</h2>
          </Reveal>

          {loading ? <LoadingState /> : null}
          {error ? <ErrorState onRetry={reload} /> : null}

          {data ? (
            <>
              <div className="filter-bar" role="group" aria-label={t("ui.updatesFilters")}>
                <button
                  type="button"
                  className={`filter-btn${filter === "all" ? " active" : ""}`}
                  onClick={() => setFilter("all")}
                  aria-pressed={filter === "all"}
                >
                  {filter === "all" && !reduce ? (
                    <motion.span layoutId="filter-pill" className="filter-pill" />
                  ) : null}
                  <span>{t("ui.all")}</span>
                </button>
                {tags.map((tag) => (
                  <button
                    type="button"
                    key={tag.key}
                    className={`filter-btn${filter === tag.key ? " active" : ""}`}
                    onClick={() => setFilter(tag.key)}
                    aria-pressed={filter === tag.key}
                  >
                    {filter === tag.key && !reduce ? (
                      <motion.span layoutId="filter-pill" className="filter-pill" />
                    ) : null}
                    <span>{tag.label}</span>
                  </button>
                ))}
              </div>

              <ol className="updates-list">
                  {visible.map((u, i) => (
                    <motion.li
                      className="update-row"
                      key={u.id}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        ease: [0.2, 0.7, 0.2, 1],
                        delay: reduce ? 0 : Math.min(i * 0.05, 0.25),
                      }}
                    >
                      <a className="update-thumb" href={u.link} target="_blank" rel="noopener" aria-label={pick(u.title, lang)}>
                        <img src={u.img} alt={pick(u.title, lang)} loading={i < 2 ? "eager" : "lazy"} />
                        <span className="thumb-icon" aria-hidden="true">
                          <IconArrow size={18} upRight />
                        </span>
                      </a>
                      <div className="update-row-body">
                        <p className="post-meta">
                          <span className="post-tag">{pick(data.tags[u.tag], lang)}</span>
                          <time className="post-date" dateTime={u.date}>
                            {formatDate(u.date, lang)}
                          </time>
                        </p>
                        <h3>{pick(u.title, lang)}</h3>
                        <p>{pick(u.text, lang)}</p>
                        <ArrowLink href={u.link}>{u.credit ? t("ui.readSource") : t("post.ig")}</ArrowLink>
                        {u.credit ? (
                          <p className="update-credit">
                            {t("ui.source")}: {u.credit}
                          </p>
                        ) : null}
                      </div>
                    </motion.li>
                  ))}
              </ol>

              <p className="note">{t("updates.sourceNote")}</p>
            </>
          ) : null}
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <h2 className="block-title">{t("updates.upcomingTitle")}</h2>
          <div className="empty-state">
            <span className="empty-mark" aria-hidden="true">
              <IconArrow size={22} />
            </span>
            <p>{t("updates.upcomingText")}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container follow-band">
          <Reveal>
            <h2 className="block-title">{t("updates.followTitle")}</h2>
            <p>{t("updates.followText")}</p>
          </Reveal>
          <Magnetic>
            <a
              className="btn btn-primary"
              href="https://www.instagram.com/rameshwarkatre/"
              target="_blank"
              rel="noopener"
            >
              <IconInstagram size={18} />
              <span>{t("updates.followBtn")}</span>
            </a>
          </Magnetic>
        </div>
      </section>
    </>
  );
}
