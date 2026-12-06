import { featuredProjects, otherProjects, profile } from "../data/portfolioData";
import { ArrowUpRight, Check, GithubIcon } from "./Icons";
import Section from "./Section";

const BrowserFrame = ({ image, url, title }) => (
  <div className="frame">
    <div className="frame-bar">
      <span className="frame-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="frame-url">{url}</span>
    </div>
    <div className="frame-shot">
      <img src={image} alt={`Screenshot of ${title}`} loading="lazy" width="1440" height="900" />
    </div>
  </div>
);

const PipelineVisual = () => (
  <div className="visual visual-pipeline" aria-label="Recap processing pipeline">
    {["Upload audio", "Transcribe", "Summarise", "Store", "Ask"].map((step, i) => (
      <div key={step} className="pipe-step" style={{ "--i": i }}>
        <span className="pipe-num">{i + 1}</span>
        <strong>{step}</strong>
      </div>
    ))}
  </div>
);

const ChartVisual = () => {
  const bars = [
    ["Centralised", 0.97],
    ["Federated", 0.978],
    ["Federated + privacy", 0.929],
  ];
  return (
    <div className="visual visual-chart" aria-label="Test AUROC by training setting">
      <p className="chart-title">Test AUROC (axis 0.80 – 1.00)</p>
      {bars.map(([name, v], i) => (
        <div key={name} className="bar-row">
          <span className="bar-name">{name}</span>
          <div className="bar-track">
            <div className="bar-fill" style={{ "--w": `${((v - 0.8) / 0.2) * 100}%`, "--i": i }} />
          </div>
          <span className="bar-val">{v.toFixed(3)}</span>
        </div>
      ))}
    </div>
  );
};

const ProjectVisual = ({ p }) => {
  if (p.image) return <BrowserFrame image={p.image} url={p.url} title={p.title} />;
  if (p.visual === "pipeline") return <PipelineVisual />;
  return <ChartVisual />;
};

const statusClass = (status) => `status status-${status.split(" ")[0].toLowerCase()}`;

const Work = () => (
  <Section
    id="work"
    label="Projects"
    title="Featured work"
    text="Backend, full-stack and AI projects, each with tests, measured results or a live deployment."
  >
    <div className="project-grid">
      {featuredProjects.map((p, i) => (
        <article key={p.title} className="project reveal" style={{ "--d": `${(i % 2) * 120}ms` }}>
          <div className="project-visual">
            <ProjectVisual p={p} />
          </div>

          <div className="project-body">
            <p className="project-kind">
              <span>{p.kind}</span>
              <span className={statusClass(p.status)}>{p.status}</span>
            </p>
            <h3>{p.title}</h3>
            <p className="project-summary">{p.summary}</p>

            <ul className="checks">
              {p.points.map((point) => (
                <li key={point}>
                  <Check size={15} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="project-foot">
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="project-actions">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                    Live demo <ArrowUpRight size={15} />
                  </a>
                )}
                {p.github ? (
                  <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                    <GithubIcon size={15} /> Code
                  </a>
                ) : (
                  <span className="muted small">Code on request</span>
                )}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>

    <div className="other reveal">
      <div className="other-head">
        <h3>More projects</h3>
        <a href={profile.github} target="_blank" rel="noreferrer" className="text-link">
          All on GitHub <ArrowUpRight size={15} />
        </a>
      </div>
      <ul className="other-list">
        {otherProjects.map((p) => (
          <li key={p.title}>
            <a href={p.live || p.github} target="_blank" rel="noreferrer">
              <strong>{p.title}</strong>
              <span>{p.note}</span>
              <ArrowUpRight size={15} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);

export default Work;
