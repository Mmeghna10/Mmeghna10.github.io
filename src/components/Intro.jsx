import { useEffect, useRef, useState } from "react";
import { heroRoles, heroStats, intro, profile, techStrip } from "../data/portfolioData";
import { ArrowRight, Download, GithubIcon, LeetcodeIcon, LinkedinIcon, Mail, MapPin } from "./Icons";

const facts = [
  { k: "Education", v: "MCA, Vellore Institute of Technology" },
  { k: "Graduating", v: "2027 · CGPA 8.33" },
  { k: "Core stack", v: "Java, Spring Boot, Python, React" },
  { k: "Looking for", v: "SDE / backend roles" },
];

// Headline word that changes every few seconds.
const RotatingRole = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % heroRoles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="rotator" aria-label={heroRoles[0]}>
      <span key={i} className="rotator-word" aria-hidden="true">
        {heroRoles[i]}
      </span>
    </span>
  );
};

// Number that counts up once it scrolls into view.
const CountUp = ({ value, decimals, suffix }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const el = ref.current;
    let frame;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / 1400, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setShown(value * eased);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref}>
      {shown.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
};

const Intro = () => (
  <section className="hero" id="top">
    <div className="hero-shapes" aria-hidden="true">
      <span className="shape shape-1" />
      <span className="shape shape-2" />
      <span className="shape shape-3" />
    </div>

    <div className="wrap hero-grid">
      <div className="hero-copy">
        <p className="label enter" style={{ "--d": "0ms" }}>
          MCA @ VIT Vellore · Class of 2027
        </p>
        <h1 className="enter" style={{ "--d": "100ms" }}>
          Hi, I'm Meghna.
          <br />I build <RotatingRole />
        </h1>
        <p className="hero-text enter" style={{ "--d": "200ms" }}>
          {intro}
        </p>

        <div className="hero-actions enter" style={{ "--d": "300ms" }}>
          <a href="#work" className="btn btn-primary">
            View projects <ArrowRight size={18} />
          </a>
          <a href={profile.resume} className="btn btn-outline" target="_blank" rel="noreferrer">
            <Download size={18} /> Resume
          </a>
        </div>

        <div className="socials enter" style={{ "--d": "400ms" }}>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinIcon />
          </a>
          <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">
            <LeetcodeIcon />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail />
          </a>
        </div>
      </div>

      <aside className="profile-card enter" style={{ "--d": "250ms" }} aria-label="At a glance">
        <div className="profile-top">
          <span className="avatar">MR</span>
          <div>
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
          </div>
        </div>
        <p className="availability">
          <span className="dot" /> Open to opportunities
        </p>
        <dl className="facts">
          {facts.map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
        <p className="profile-loc">
          <MapPin size={16} /> {profile.location}
        </p>
      </aside>
    </div>

    <div className="wrap">
      <dl className="stats enter" style={{ "--d": "500ms" }}>
        {heroStats.map((s) => (
          <div key={s.label}>
            <dd>
              <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
            </dd>
            <dt>{s.label}</dt>
          </div>
        ))}
      </dl>
    </div>

    <div className="marquee" aria-label="Technologies I use">
      <div className="marquee-track">
        {[...techStrip, ...techStrip].map((t, i) => (
          <span key={i} aria-hidden={i >= techStrip.length}>
            {t}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default Intro;
