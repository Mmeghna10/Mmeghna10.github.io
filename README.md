# Meghna · Portfolio

Personal portfolio of **Meghna**, MCA @ VIT Vellore, backend & full-stack developer.

Built with **React 19 + Vite** and plain CSS. Responsive, with real project screenshots, and
no tracking.

## Sections

- **Intro**: role, short summary and links
- **Selected work**: PlacementHub, TravelByChance, CareerScript, Recap, GenePrivAI, plus smaller projects
- **Skills**: languages, backend, frontend, databases, DevOps, AI/ML
- **Education**: MCA (VIT Vellore), BCA, certifications
- **Contact**: a message form that emails me, plus email, LinkedIn, GitHub and resume links

## Editing content

All text, links and projects live in one file: [`src/data/portfolioData.js`](src/data/portfolioData.js).
Replace `public/resume.pdf` to update the downloadable resume.

**Contact form:** messages are delivered to mmeghna1018@gmail.com through Web3Forms (no backend
needed). The public access key is `contactFormKey` in `src/data/portfolioData.js`. Replying to a
message in Gmail goes to the visitor's email.

**Colour theme:** buttery yellow and white, set by `data-theme="butter"` on `<html>` in `index.html`.
Change it to `data-theme="teal"` for teal blue, or remove the attribute for lavender.

## Run locally

```bash
npm install
npm run dev
```

Build for production with `npm run build` (output in `dist/`). Deploys as a static site on Vercel or Netlify.

## Contact

- GitHub: https://github.com/Mmeghna10
- LinkedIn: https://www.linkedin.com/in/mmeghna1018/
- Email: mmeghna1018@gmail.com
