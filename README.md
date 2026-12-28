# Al-Khwarizmi University Website

A bilingual university website for Al-Khwarizmi University, featuring academic programs, campus life, admissions information, events, FAQs, and contact forms. The site is available in English and Arabic, with a responsive layout and interactive page animations.

## Features

- English homepage at `index.html`
- Arabic homepage at `ar/index.html`, with right-to-left layout
- Sections for programs, student activities, facilities, gallery, events, admissions, FAQs, and contact
- Interactive hero animation powered by Three.js
- Scroll and entrance animations powered by GSAP and ScrollTrigger
- Smooth scrolling powered by Lenis
- Responsive styling in `style.css`

## Project Structure

```text
.
├── index.html       # English homepage
├── ar/
│   └── index.html   # Arabic homepage
├── main.js          # Shared interactions and animations
├── style.css        # Shared responsive styles
└── README.md
```

## Run Locally

No build step or package installation is required. Open `index.html` in a browser, or serve the project directory with any static web server. For example, with Python installed:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>. Use the language switch in the navigation to open the Arabic page.

The page loads Three.js, GSAP, ScrollTrigger, Lenis, and web fonts from external CDNs, so an internet connection is needed for those resources. Images are also loaded from external image hosts.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- [Three.js](https://threejs.org/)
- [GSAP](https://gsap.com/) and ScrollTrigger
- [Lenis](https://lenis.darkroom.engineering/)

## Notes

The admissions and contact forms currently show a client-side confirmation message. They are not connected to a server or email delivery service.
