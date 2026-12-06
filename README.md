# AUREL Studio
### Spaces Shaped with Intent.

**Live Website:** https://manish19mk.github.io/aurel-studio/

An AI-assisted portfolio project showcasing a refined digital experience for a fictional architecture and interior design studio.

AUREL Studio explores an editorial visual direction through a warm ivory and charcoal palette, expressive typography, immersive architectural imagery, interactive project presentations, subtle motion, and a Three.js-powered visual study.

**Project Type:** Portfolio Demonstration  
**Category:** Architecture & Interior Design  
**Format:** Responsive Single-Page Website  
**Development Approach:** AI-Assisted Development using OpenCode and multiple AI models

---

## 1. Project Overview

AUREL Studio is a conceptual digital experience designed around the identity of a contemporary architecture and interior design practice.

The website combines editorial layouts, spacious compositions, refined typography, and interactive elements to create a sophisticated studio presentation.

The project was generated using AI-assisted development tools, with OpenCode coordinating multiple AI models, including DeepSeek, Gemini, and Claude.

This repository is published for portfolio viewing and evaluation.

---

## 2. Features

- Responsive single-page website
- Editorial-inspired visual design
- Warm ivory, charcoal, and bronze colour palette
- Instrument Serif, Inter Tight, and IBM Plex Mono typography
- Interactive desktop and mobile navigation
- Animated hero and content sections
- Architectural project portfolio grid
- Interactive project detail dialog
- GSAP-powered scroll animations
- Three.js-powered architectural form study
- Responsive layouts across screen sizes
- Reduced-motion support
- Accessible navigation and interactive elements
- Contact form interface with optional external endpoint integration

---

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling, layouts and responsive design |
| JavaScript | Content rendering and interactions |
| Three.js | Interactive 3D visual study |
| GSAP | Animation and scroll interactions |
| Google Fonts | Typography |

No build step or package manager is required.

---

## 4. Project Structure

```text
AUREL-Studio/
│
├── index.html
├── config.js
├── README.md
├── LICENSE.txt
├── CREDITS.txt
│
├── .vscode/
│
└── assets/
    ├── favicon.svg
    │
    └── images/
        ├── hero.webp
        ├── studio-main.webp
        ├── studio-detail.webp
        ├── project-solace.webp
        ├── project-casa.webp
        ├── project-monolith.webp
        ├── project-atelier.webp
        ├── project-courtyard.webp
        ├── project-form.webp
        ├── texture.webp
        └── og.webp
```

---

## 5. Running the Project Locally

The project does not require a build process.

Keep `index.html`, `config.js`, and the `assets/` directory together.

Run a local server from the project directory:

**Using Node.js**

```bash
npx serve .
```

**Using Python**

```bash
python -m http.server 8080
```

Open the local address provided by the server in your browser.

A local HTTP server is recommended because browser security restrictions can prevent the Three.js ES module from loading when opening the HTML file directly through `file://`.

---

## 6. Configuration Architecture

Website content and visual settings are managed through `config.js`, using the `window.AUREL_CONFIG` object.

The configuration covers:

- SEO metadata
- Brand identity
- Theme colours
- Navigation
- Hero content
- Studio information
- Project portfolio
- Design philosophy
- Services
- Process
- Statistics
- Contact information
- Social links
- Footer content
- Feature options

The website uses this configuration to render its content dynamically.

---

## 7. Visual Direction

**Design Concept:** Contemporary architecture with an editorial presentation.

**Colour Palette:** Warm ivory, charcoal, stone, and bronze.

**Typography:**
- Instrument Serif — Display typography
- Inter Tight — Primary interface typography
- IBM Plex Mono — Supporting labels and metadata

**Visual Characteristics:**
- Generous whitespace
- Asymmetrical project compositions
- Large architectural imagery
- Minimal navigation
- Refined transitions
- Subtle interactive details

---

## 8. Motion and Interactive Experience

The website uses GSAP and ScrollTrigger for scroll-based animation and transitions.

Three.js powers a decorative architectural form study in the design philosophy section.

The 3D scene responds to pointer movement and page scrolling, with a static image fallback when WebGL is unavailable or the feature is disabled.

The experience also supports reduced-motion preferences.

---

## 9. Quality Assurance

The original project QA report records automated checks using headless Chrome and Puppeteer.

Reported checks include:

- Responsive layout checks at 320, 375, 768, 1024, 1440 and 1920 pixels
- No horizontal overflow at the tested widths
- No console errors or failed requests during the reported test run
- Image loading checks
- Three.js rendering and pointer interaction
- Reduced-motion behaviour
- Project dialog keyboard interactions
- Mobile navigation and focus handling
- Navigation anchors and duplicate ID checks
- Contact form validation and fallback behaviour

Additional testing is recommended on Safari, Firefox, real mobile devices, screen readers, and the final hosting environment.

---

## 10. Project Scope and Limitations

AUREL Studio is a fictional studio concept created for portfolio demonstration.

- Studio information, project names, statistics, addresses, and contact details are fictional.
- Project photography is AI-generated placeholder imagery.
- Social links are demonstration links.
- The contact form does not include a connected backend by default.
- No CMS, analytics, cookie-consent system, or multilingual functionality is included.
- The website relies on external CDN resources for fonts and animation libraries.

The project should not be interpreted as a representation of a real architecture practice or completed client projects.

---

## 11. AI-Assisted Development

This project was generated using an AI-assisted development workflow.

**Development environment:** OpenCode

**AI models used:** DeepSeek, Google Gemini, and Anthropic Claude.

AI-generated output was used as the basis of the project. The project is presented transparently as an AI-assisted portfolio demonstration.

Third-party technologies, libraries, fonts, and other resources remain subject to their respective terms and licences.

---

## 12. Copyright and Usage

AUREL Studio is published as a proprietary portfolio demonstration project.

This repository is made available for viewing and evaluation. No permission is granted to reuse, reproduce, redistribute, modify, or commercially exploit project materials to the extent that the relevant rights are owned or controlled by the project creator.

AI-generated materials may not be unique, and their protection is subject to applicable law and relevant provider terms.

Third-party components remain subject to their respective licences.

For further information, refer to `LICENSE.txt` and `CREDITS.txt`.

---

**AUREL Studio — Spaces Shaped with Intent.**
