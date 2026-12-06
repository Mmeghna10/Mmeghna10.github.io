const Section = ({ id, label, title, text, children, className = "" }) => (
  <section id={id} className={`section ${className}`}>
    <div className="wrap">
      <div className="section-head reveal">
        <p className="label">{label}</p>
        <h2>{title}</h2>
        {text && <p className="section-text">{text}</p>}
      </div>
      {children}
    </div>
  </section>
);

export default Section;
