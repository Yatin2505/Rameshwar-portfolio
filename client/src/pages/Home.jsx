import { Fragment, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useContent } from "../api.js";
import { formatDate, pick, useLang } from "../i18n.jsx";
import {
  ArrowLink,
  Chakra3D,
  CountUp,
  CtaBand,
  ErrorState,
  IconArrow,
  IconFlag,
  IconInstagram,
  IconMapPin,
  IconUsers,
  LoadingState,
  Lotus3D,
  Magnetic,
  Mandala,
  Reveal,
  SectionHead,
  Tilt,
} from "../components/ui.jsx";

const FOCUS = [
  { n: "01", t: "f1t", d: "f1d", tone: "warm" },
  { n: "02", t: "f2t", d: "f2d", tone: "emerald" },
  { n: "03", t: "f3t", d: "f3d", tone: "gold" },
];

const STATS = [
  { tone: "cream", icon: IconMapPin },
  { tone: "dark", icon: IconUsers },
  { tone: "saffron", icon: IconFlag },
  { tone: "mint", icon: IconUsers },
];

const MANTRAS = ["q1", "q2", "q3"];

export default function Home() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const { data, loading, error, reload } = useContent();

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bigWordY = useTransform(scrollYProgress, [0, 1], ["0%", "34%"]);

  /* soft spotlight that follows the pointer inside the hero */
  const spotX = useMotionValue(58);
  const spotY = useMotionValue(30);
  const spotLeft = useTransform(spotX, (v) => `${v}%`);
  const spotTop = useTransform(spotY, (v) => `${v}%`);

  function onHeroMove(e) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    spotX.set(((e.clientX - r.left) / r.width) * 100);
    spotY.set(((e.clientY - r.top) / r.height) * 100);
  }

  const name = t("brand.name");
  const words = name.split(" ");
  const followers = data?.social?.instagram?.followers || "2,801";
  const updateCount = data?.updates?.length ?? 9;

  const statValues = [
    <CountUp value={2} />,
    <CountUp value={2800} suffix="+" />,
    <CountUp value={1} />,
    t("stat4.num"),
  ];

  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="hero" ref={heroRef} onMouseMove={onHeroMove}>
        <div className="hero-bg" aria-hidden="true">
          <Mandala className="hero-mandala hero-mandala-a" />
          <Mandala className="hero-mandala hero-mandala-b" />
          <span className="hero-glow hero-glow-a" />
          <span className="hero-glow hero-glow-b" />
          <motion.span className="hero-spot" style={{ left: spotLeft, top: spotTop }} />
        </div>
        <motion.span
          className="hero-watermark"
          aria-hidden="true"
          style={reduce ? undefined : { y: bigWordY }}
        >
          सेवा
        </motion.span>

        <div className="container hero-grid">
          <div className="hero-copy">
            <motion.h1
              className="hero-title"
              initial={reduce ? false : "hidden"}
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } }}
            >
              {words.map((w, i) => (
                <Fragment key={`${w}-${i}`}>
                  <span className="hero-word-wrap">
                    <motion.span
                      className="hero-word"
                      variants={{
                        hidden: { y: "112%", opacity: 0 },
                        show: {
                          y: "0%",
                          opacity: 1,
                          transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] },
                        },
                      }}
                    >
                      {w}
                    </motion.span>
                  </span>{" "}
                </Fragment>
              ))}
            </motion.h1>

            <motion.p
              className="hero-name-en"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              {lang === "hi" ? "Rameshwar Dharamlal Katre" : "रामेश्वर धरमलाल कटरे"}
            </motion.p>

            <motion.p
              className="hero-lede"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.58, duration: 0.6 }}
            >
              {t("hero.lede")}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <Magnetic>
                <Link className="btn btn-primary btn-shine" to="/about">
                  <span>{t("hero.btnAbout")}</span>
                  <IconArrow size={18} />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link className="btn btn-line" to="/contact">
                  <span>{t("hero.btnContact")}</span>
                </Link>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            className="hero-stage"
            style={reduce ? undefined : { y: stageY }}
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1], delay: 0.1 }}
          >
            <Tilt className="hero-arch" max={7}>
              <div className="arch-frame">
                <div className="arch-inner">
                  <span className="arch-watermark" aria-hidden="true">
                    रा
                  </span>
                  <div className="arch-photo">
                    <img
                      src="/assets/img/ig/profile.jpg"
                      alt={t("brand.name")}
                      width="150"
                      height="150"
                      loading="eager"
                    />
                  </div>
                  <div className="arch-cap">
                    <strong>{t("brand.name")}</strong>
                    <span>{t("hero.cap")}</span>
                  </div>
                </div>
                <Chakra3D className="orn orn-chakra" />
                <Lotus3D className="orn orn-lotus" />
              </div>
            </Tilt>

            <motion.div
              className="hero-chip chip-one"
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="chip-icon" aria-hidden="true">
                <IconInstagram size={18} />
              </span>
              <span className="chip-text">
                <strong>{followers}</strong>
                <span>{t("hero.chip1.lbl")}</span>
              </span>
            </motion.div>

            <motion.div
              className="hero-chip chip-two"
              animate={reduce ? undefined : { y: [0, 9, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            >
              <span className="chip-icon" aria-hidden="true">
                <IconArrow size={18} />
              </span>
              <span className="chip-text">
                <strong>{updateCount}</strong>
                <span>{t("hero.chip2.lbl")}</span>
              </span>
            </motion.div>

            <motion.div
              className="hero-chip chip-three"
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
            >
              <span className="chip-text">
                <strong>{t("hero.chip3.num")}</strong>
                <span>{t("hero.chip3.lbl")}</span>
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ---------- saffron ribbon marquee ---------- */}
      <section className="mantras" aria-label={t("q1")}>
        <div className="ribbon">
          <div className="marquee">
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <div className="marquee-group" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
                  {MANTRAS.map((k) => (
                    <span className="marquee-item" key={k}>
                      {t(k)}
                      <span className="marquee-sep" aria-hidden="true">
                        ✦
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- intro + bento stats ---------- */}
      <section className="section intro-section">
        <div className="container intro-grid">
          <Reveal className="intro-prose">
            <span className="section-rule" aria-hidden="true" />
            <h2 className="block-title">{t("intro.title")}</h2>
            <p>{t("intro.p1")}</p>
            <p>{t("intro.p2")}</p>
            <div className="section-link">
              <ArrowLink to="/about">{t("intro.more")}</ArrowLink>
            </div>
          </Reveal>

          <div className="bento-stats">
            {STATS.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.tone} delay={i * 0.07}>
                  <Tilt className={`bento-card bento-${s.tone}`} max={6}>
                    <span className="bento-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <div className="bento-num">{statValues[i]}</div>
                    <div className="bento-lbl">{t(`stat${i + 1}.lbl`)}</div>
                  </Tilt>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- focus areas ---------- */}
      <section className="section section-surface focus-section">
        <div className="container">
          <SectionHead title={t("focus.title")} sub={t("focus.sub")} />
          <div className="focus-grid">
            {FOCUS.map((f, i) => (
              <Reveal key={f.n} delay={i * 0.08}>
                <Tilt className={`focus-card focus-${f.tone}`} max={7}>
                  <span className="focus-num" aria-hidden="true">
                    {f.n}
                  </span>
                  <h3>{t(f.t)}</h3>
                  <p>{t(f.d)}</p>
                  <Link className="focus-link" to="/work" aria-label={t(f.t)}>
                    <IconArrow size={18} />
                  </Link>
                </Tilt>
              </Reveal>
            ))}
          </div>
          <div className="section-link center">
            <ArrowLink to="/work">{t("focus.more")}</ArrowLink>
          </div>
        </div>
      </section>

      {/* ---------- latest verified updates ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead title={t("home.updatesTitle")} sub={t("home.updatesSub")} />
          {loading ? <LoadingState /> : null}
          {error ? <ErrorState onRetry={reload} /> : null}
          {data ? (
            <div className="update-cards">
              {data.updates.slice(0, 3).map((u, i) => (
                <Reveal key={u.id} delay={i * 0.08}>
                  <Tilt className="update-card" max={6}>
                    <Link className="update-card-media" to="/updates" aria-label={pick(u.title, lang)}>
                      <img
                        src={u.img}
                        alt={pick(u.title, lang)}
                        loading={i === 0 ? "eager" : "lazy"}
                      />
                      <span className="update-date-chip">{formatDate(u.date, lang)}</span>
                    </Link>
                    <div className="update-card-body">
                      <p className="post-meta">
                        <span className="post-tag">{pick(data.tags[u.tag], lang)}</span>
                      </p>
                      <h3>{pick(u.title, lang)}</h3>
                      <p>{pick(u.text, lang)}</p>
                      <ArrowLink href={u.link}>
                        {u.credit ? t("ui.readSource") : t("post.ig")}
                      </ArrowLink>
                    </div>
                  </Tilt>
                </Reveal>
              ))}
            </div>
          ) : null}
          <div className="section-link center">
            <ArrowLink to="/updates">{t("home.updatesMore")}</ArrowLink>
          </div>
        </div>
      </section>

      {/* ---------- quote band with mandala ---------- */}
      <section className="quote-band">
        <Mandala className="quote-mandala" />
        <div className="container quote-inner">
          <span className="quote-mark" aria-hidden="true">
            &ldquo;
          </span>
          <Reveal>
            <blockquote>{t("quote.text")}</blockquote>
            <cite>{t("quote.cite")}</cite>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
