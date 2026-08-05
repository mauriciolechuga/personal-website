# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: Waterloo/Ontario/Canada hiring managers, recruiters, and technical leads screening for Digital Product, E-Commerce, Project/Program Management, or Business Analyst roles. They land on the site from a resume link, LinkedIn, or job application and are doing a fast credibility check (does this person have real, quantified experience and can they work with a dev team) before deciding to reach out or move to interview.

Secondary: professional contacts and collaborators looking up Mauricio's background.

## Product Purpose

A personal portfolio/CV site for Mauricio Lechuga. It exists to support his job search and professional visibility by presenting his experience, skills, and education in a scannable, credible, modern format, and to make it easy to contact him or download his resume.

Success: a visitor forms an accurate, positive impression quickly and either downloads the resume, emails him, or clicks through to LinkedIn.

## Positioning

Technical + digital product hybrid: Mauricio pairs hands-on programming training (Diploma in Computer Programming, Conestoga College) and working fluency in JavaScript, C#, Python, SQL with real digital-product and e-commerce delivery experience (QA automation, session analytics, A/B testing, product data integrity). This lets him work with engineering teams more fluently than a typical product/project manager or business analyst, bridging stakeholders and developers directly rather than through translation. Future edits should lead with this hybrid credibility and the current digital-product/e-commerce framing, not generic Agile/Scrum PM buzzwords or an outdated PM/BA-job-title-first pitch.

## Operating Context

Single-page site with sections: About/Hero, Experience (timeline), Skills (categorized cards), Education, Contact. Resume is downloadable as a PDF (`public/resume.pdf`). Primary external links: LinkedIn (linkedin.com/in/mlechuga), email (mauriciolechuga@gmail.com). Deployed on Vercel at mauricio.lechuga.cc.

## Capabilities and Constraints

- Static content site: React 19 + Vite + Tailwind (via CDN) + Framer Motion + lucide-react icons. No backend, no CMS, no forms that submit data.
- Light/dark theme toggle, persisted via localStorage, defaulting to system preference.
- Content (experience, skills, education) lives in `constants.ts` / `types.ts` as structured data, not hardcoded in markup.
- Employment history, dates, and achievement figures (e.g. "25% efficiency boost", "40% reduction in escalations") are factual resume claims — do not alter, embellish, or invent numbers when touching this content.

## Brand Commitments

- Name: Mauricio Lechuga. Voice: professional, results/metrics-oriented, understated (no slang or gimmicks).
- Existing visual identity: minimal, modern, blue-accented (blue-600/400) on neutral/white-black grayscale, Inter typeface, soft rounded cards, timeline-style experience layout. Treated as incumbent system to preserve/extend, not replace, absent an explicit redesign request.

## Evidence on Hand

- Full work history, achievements, and education already captured in `constants.ts` (IWPR, Business Luxury Media, HuffPost, Conestoga College, Universidad Iberoamericana) plus a downloadable resume PDF at `public/resume.pdf`.
- **Pending, not yet provided** — future work must not fabricate these: LinkedIn recommendations/endorsements, certifications currently in progress (e.g. PMP/CSM, unspecified), and project/portfolio case-study samples from past PM/BA work. Ask Mauricio for the real content before adding any of these sections.

## Product Principles

1. Every claim on the page must be truthful and traceable to the resume/real history — no invented metrics, testimonials, or credentials.
2. Lead with the technical-hybrid, digital-product/e-commerce differentiator, not generic PM/Agile buzzwords.
3. Optimize for a fast, scannable credibility check by a recruiter/hiring manager, not for a long narrative read.
4. Keep the ask low-friction: resume download and direct contact (email/LinkedIn) should never be more than one click from any section.
5. Current framing is "employed, but open to opportunities" — softer than an active, urgent job search; tone and CTAs should reflect being selectively open, not desperate or unemployed.

## Accessibility & Inclusion

No project-specific accessibility requirement has been established beyond standard practice (semantic HTML, alt text, keyboard/contrast support already present in the current implementation).
