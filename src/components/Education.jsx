import { certifications, education } from "../data/portfolioData";
import Section from "./Section";

const Education = () => (
  <Section id="education" label="Education" title="Education">
    <div className="edu-grid">
      {education.map((e, i) => (
        <div key={e.degree} className="card edu reveal" style={{ "--d": `${i * 100}ms` }}>
          <div className="edu-top">
            <span className="edu-period">{e.period}</span>
            <span className="edu-grade">{e.grade}</span>
          </div>
          <h3>{e.degree}</h3>
          <p className="edu-school">{e.school}</p>
        </div>
      ))}

      <div className="card edu reveal" style={{ "--d": "200ms" }}>
        <div className="edu-top">
          <span className="edu-period">Certifications</span>
        </div>
        <ul className="cert-list">
          {certifications.map((c) => (
            <li key={c.title}>
              <strong>{c.title}</strong>
              <span>{c.issuer}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
);

export default Education;
