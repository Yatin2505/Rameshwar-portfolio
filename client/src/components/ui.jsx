import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useLang } from "../i18n.jsx";

/* ---------- icons (inline SVG, no icon fonts, no emoji) ---------- */

export function IconFacebook({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"
      />
    </svg>
  );
}

export function IconInstagram({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.07 1.25.07 1.65.07 4.81s0 3.6-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.25.07-1.65.07-4.85.07s-3.6 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.44 2.2 8.84 2.2 12 2.2zm0 4.86a4.94 4.94 0 1 0 0 9.88 4.94 4.94 0 0 0 0-9.88zm0 8.14a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.15-8.66a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3z"
      />
    </svg>
  );
}

export function IconArrow({ size = 18, upRight = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {upRight ? (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7 17 17 7M9 7h8v8"
        />
      ) : (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 12h14M13 6l6 6-6 6"
        />
      )}
    </svg>
  );
}

export function IconUp({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 19V5M6 11l6-6 6 6"
      />
    </svg>
  );
}

export function IconClose({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        d="M6 6l12 12M18 6 6 18"
      />
    </svg>
  );
}

export function IconChevron({ dir = "right", size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d={dir === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}
      />
    </svg>
  );
}

export function IconMapPin({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"
      />
      <circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function IconUsers({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="9" cy="8" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        d="M2.8 19c.6-3.3 3-5 6.2-5s5.6 1.7 6.2 5M16 5.4a3.1 3.1 0 0 1 0 5.9M18.2 14.6c1.8.7 2.8 2.1 3.2 4.4"
      />
    </svg>
  );
}

export function IconFlag({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 21V4M6 4c4-2.4 7 2.4 12 0v9c-5 2.4-8-2.4-12 0"
      />
    </svg>
  );
}

/* ---------- 3D-style ornaments (pure SVG, no external assets) ---------- */

export function Mandala({ className = "" }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg className={className} viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.1">
        <circle cx="200" cy="200" r="196" />
        <circle cx="200" cy="200" r="170" />
        <circle cx="200" cy="200" r="112" />
        <circle cx="200" cy="200" r="66" />
        {petals.map((a) => (
          <g key={a} transform={`rotate(${a} 200 200)`}>
            <path d="M200 32 C234 84 234 130 200 172 C166 130 166 84 200 32 Z" />
            <path d="M200 198 C222 188 238 172 246 148 C218 154 200 170 200 198 Z" />
            <circle cx="200" cy="40" r="4" />
          </g>
        ))}
        {petals.map((a) => (
          <g key={`inner-${a}`} transform={`rotate(${a + 15} 200 200)`}>
            <path d="M200 100 C216 126 216 150 200 174 C184 150 184 126 200 100 Z" />
          </g>
        ))}
        <circle cx="200" cy="200" r="22" />
      </g>
    </svg>
  );
}

/* Golden chakra wheel with layered gold gradients and highlights */
export function Chakra3D({ className = "" }) {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg className={className} viewBox="0 0 260 260" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="rk-ch-gold" cx="34%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#fff6d4" />
          <stop offset="34%" stopColor="#f3d692" />
          <stop offset="68%" stopColor="#c79a3c" />
          <stop offset="100%" stopColor="#7e5212" />
        </radialGradient>
        <radialGradient id="rk-ch-deep" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#6a430c" />
          <stop offset="100%" stopColor="#241503" />
        </radialGradient>
      </defs>
      <circle cx="130" cy="130" r="119" fill="url(#rk-ch-gold)" />
      <circle cx="130" cy="130" r="112" fill="url(#rk-ch-deep)" />
      <circle cx="130" cy="130" r="108" fill="none" stroke="url(#rk-ch-gold)" strokeWidth="9" />
      <circle cx="130" cy="130" r="93" fill="none" stroke="url(#rk-ch-gold)" strokeWidth="3" opacity="0.85" />
      {spokes.map((a) => (
        <g key={a} transform={`rotate(${a} 130 130)`}>
          <line
            x1="130"
            y1="42"
            x2="130"
            y2="112"
            stroke="url(#rk-ch-gold)"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <circle cx="130" cy="38" r="5.6" fill="url(#rk-ch-gold)" />
        </g>
      ))}
      <circle cx="130" cy="130" r="34" fill="url(#rk-ch-gold)" />
      <circle cx="130" cy="130" r="24" fill="url(#rk-ch-deep)" />
      <circle cx="130" cy="130" r="10" fill="url(#rk-ch-gold)" />
      <path
        d="M42 96 A102 102 0 0 1 128 30"
        fill="none"
        stroke="rgba(255,255,255,.6)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Saffron lotus with layered petals and a soft ground shadow */
export function Lotus3D({ className = "" }) {
  const layers = [
    { r: -62, fill: "#a83a0a", scale: 0.98 },
    { r: -31, fill: "#cf5714", scale: 1.02 },
    { r: 0, fill: "#ef8326", scale: 1.08 },
    { r: 31, fill: "#cf5714", scale: 1.02 },
    { r: 62, fill: "#a83a0a", scale: 0.98 },
    { r: -16, fill: "#f6ad55", scale: 0.8 },
    { r: 16, fill: "#f6ad55", scale: 0.8 },
    { r: 0, fill: "#ffd693", scale: 0.62 },
  ];
  return (
    <svg className={className} viewBox="0 0 220 190" aria-hidden="true" focusable="false">
      <ellipse cx="110" cy="162" rx="62" ry="10" fill="rgba(20,49,42,.28)" />
      {layers.map((p, i) => (
        <g key={i} transform={`translate(110 152) rotate(${p.r}) scale(${p.scale})`}>
          <path
            d="M0 0 C-27 -34 -31 -86 0 -128 C31 -86 27 -34 0 0 Z"
            fill={p.fill}
            stroke="#752a06"
            strokeWidth="1.4"
          />
          <path
            d="M0 -8 C-12 -38 -14 -76 0 -110"
            fill="none"
            stroke="rgba(255,238,205,.55)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      ))}
      <circle cx="110" cy="142" r="10" fill="#f6d27a" />
      <circle cx="110" cy="142" r="4.5" fill="#c79a3c" />
    </svg>
  );
}

/* ---------- motion helpers ---------- */

export function Reveal({ children, delay = 0, y = 18, className, as = "div" }) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  if (reduce) return <MotionTag className={className}>{children}</MotionTag>;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1], delay }}
    >
      {children}
    </MotionTag>
  );
}

export function CountUp({ value, suffix = "", className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.5,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/* Button that leans slightly toward the pointer */
export function Magnetic({ children, className = "", strength = 10 }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  function move(e) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set((dx / r.width) * strength);
    y.set((dy / r.height) * strength);
  }
  function leave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      className={`magnetic ${className}`.trim()}
      style={{ x: sx, y: sy }}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      {children}
    </motion.div>
  );
}

/* 3D tilt card with a soft light reflection that follows the pointer */
export function Tilt({ children, className = "", max = 7, glare = true }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 200, damping: 20, mass: 0.5 };
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), spring);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), spring);

  function move(e) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    px.set(nx - 0.5);
    py.set(ny - 0.5);
    e.currentTarget.style.setProperty("--gx", `${nx * 100}%`);
    e.currentTarget.style.setProperty("--gy", `${ny * 100}%`);
  }
  function leave() {
    px.set(0);
    py.set(0);
  }

  return (
    <motion.div
      className={`tilt ${className}`.trim()}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      {children}
      {glare ? <span className="tilt-glare" aria-hidden="true" /> : null}
    </motion.div>
  );
}

/* ---------- small building blocks ---------- */

export function SectionHead({ title, sub, id }) {
  return (
    <Reveal className="section-head">
      <span className="section-rule" aria-hidden="true" />
      <h2 id={id}>{title}</h2>
      {sub ? <p>{sub}</p> : null}
    </Reveal>
  );
}

export function ArrowLink({ to, href, children, className = "" }) {
  const cls = `inline-link arrow-link ${className}`.trim();
  const Inner = (
    <>
      <span>{children}</span>
      <IconArrow size={16} upRight={Boolean(href)} />
    </>
  );
  if (to) {
    return (
      <Link className={cls} to={to}>
        {Inner}
      </Link>
    );
  }
  return (
    <a className={cls} href={href} target="_blank" rel="noopener">
      {Inner}
    </a>
  );
}

export function PageHero({ title, lead }) {
  const reduce = useReducedMotion();
  return (
    <section className="page-hero">
      <div className="page-hero-deco" aria-hidden="true">
        <Mandala className="page-hero-mandala" />
        <span className="orb orb-one" />
        <span className="orb orb-two" />
      </div>
      <div className="container page-hero-inner">
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {title}
        </motion.h1>
        {lead ? (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {lead}
          </motion.p>
        ) : null}
      </div>
    </section>
  );
}

export function CtaBand() {
  const { t } = useLang();
  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta-panel">
          <span className="cta-ornament cta-ornament-a" aria-hidden="true" />
          <span className="cta-ornament cta-ornament-b" aria-hidden="true" />
          <Reveal className="cta-copy">
            <h2>{t("cta.title")}</h2>
            <p>{t("cta.text")}</p>
          </Reveal>
          <Magnetic>
            <Link className="btn btn-light btn-shine" to="/contact">
              <span>{t("cta.btn")}</span>
              <IconArrow size={18} />
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

export function LoadingState() {
  const { t } = useLang();
  return (
    <div className="state-box" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p>{t("ui.loading")}</p>
    </div>
  );
}

export function ErrorState({ onRetry }) {
  const { t } = useLang();
  return (
    <div className="state-box state-error" role="alert">
      <h2>{t("ui.errorTitle")}</h2>
      <p>{t("ui.errorText")}</p>
      <button className="btn btn-line" type="button" onClick={onRetry}>
        {t("ui.retry")}
      </button>
    </div>
  );
}
