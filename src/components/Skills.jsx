import { skills } from "../data/portfolioData";
import Section from "./Section";

const Skills = () => (
  <Section
    id="skills"
    label="Skills"
    title="Technical skills"
    text="Everything listed here is used in at least one of the projects above."
    className="section-alt"
  >
    <div className="skills-grid">
      {skills.map((s) => (
        <div key={s.area} className="card skill reveal">
          <h3>{s.area}</h3>
          <div className="tags">
            {s.items.split(", ").map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
