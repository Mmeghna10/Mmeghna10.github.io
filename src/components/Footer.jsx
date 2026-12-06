import { navLinks, profile } from "../data/portfolioData";

const Footer = () => (
  <footer className="site-footer">
    <div className="wrap footer-inner">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <nav aria-label="Footer">
        {navLinks.map(({ id, label }) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
    </div>
  </footer>
);

export default Footer;
