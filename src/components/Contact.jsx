import { useState } from "react";
import { contactFormEndpoint, contactFormKey, profile } from "../data/portfolioData";
import { Check, Download, GithubIcon, LinkedinIcon, Mail } from "./Icons";

const empty = { name: "", email: "", company: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(contactFormEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: contactFormKey,
          subject: `Portfolio message from ${form.name}`,
          from_name: "Meghna's portfolio",
          name: form.name,
          email: form.email,
          company: form.company || "Not given",
          message: form.message,
          botcheck: e.target.elements.botcheck.checked,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false" || data.success === false) {
        throw new Error(data.message || data.body?.message || `HTTP ${res.status}`);
      }
      setStatus("sent");
      setForm(empty);
    } catch (err) {
      // The service's own reason shows in the browser console.
      console.warn("Contact form not delivered:", err.message);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="contact reveal">
          <div className="contact-info">
            <p className="label label-light">Contact</p>
            <h2>Let's work together</h2>
            <p className="contact-text">
              I'm looking for SDE and backend internships, and full-time roles from 2027. Send me a
              message and I'll get back to you by email.
            </p>
            <ul className="contact-links">
              <li>
                <a href={`mailto:${profile.email}`}>
                  <Mail size={17} /> {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <LinkedinIcon size={17} /> LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <GithubIcon size={17} /> GitHub
                </a>
              </li>
              <li>
                <a href={profile.resume} target="_blank" rel="noreferrer">
                  <Download size={17} /> Download resume
                </a>
              </li>
            </ul>
          </div>

          {status === "sent" ? (
            <div className="form-card form-done" role="status">
              <span className="done-icon">
                <Check size={28} />
              </span>
              <h3>Message sent</h3>
              <p>Thank you for reaching out. I'll reply to your email soon.</p>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setStatus("idle")}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="form-card" onSubmit={submit}>
              <div className="form-row">
                <label>
                  <span>Your name</span>
                  <input name="name" value={form.name} onChange={update} required autoComplete="name" />
                </label>
                <label>
                  <span>Your email</span>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update}
                    required
                    autoComplete="email"
                  />
                </label>
              </div>
              <label>
                <span>
                  Company <em>(optional)</em>
                </span>
                <input name="company" value={form.company} onChange={update} autoComplete="organization" />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows="5" value={form.message} onChange={update} required />
              </label>
              {/* Hidden field that only bots fill in */}
              <input type="checkbox" name="botcheck" className="honey" tabIndex="-1" autoComplete="off" />

              {status === "error" && (
                <p className="form-error" role="alert">
                  Sorry, the message couldn't be sent. Please email me at{" "}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </p>
              )}

              <button type="submit" className="btn btn-primary btn-block" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              {status === "sending" && (
                <p className="form-note" role="status">
                  This can take a few seconds. Please keep this page open.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
