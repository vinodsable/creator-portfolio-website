# Vinod Sable — Creator Portfolio

A single-page portfolio for Vinod Sable, presenting web development services, selected practice projects, programming tutorials, experience and contact information.

## Features

- Responsive single-page layout with section navigation
- Mobile navigation menu
- Scroll-reveal effects and active navigation state
- YouTube video cards with an embedded player modal
- Contact form submission through Formspree
- Desktop pointer effects and background particles
- Reduced-motion support

## Technology

- HTML5
- CSS3 (custom properties, Grid, Flexbox and media queries)
- Vanilla JavaScript (DOM APIs, Intersection Observer, Canvas and Fetch)
- Google Fonts: Inter and Instrument Serif
- Formspree for contact form handling
- YouTube embed for tutorial playback

## Project structure

```text
creator-portfolio-website/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

Add the profile image at `images/profile.jpg` if you want it displayed in the hero section. The page hides the image if the file is unavailable.

## Run locally

No build step or package installation is required.

1. Download or clone the repository.
2. Open `index.html` in a browser, or serve the folder with a local static server.
3. Keep `index.html`, `style.css` and `script.js` in the same directory.

## Deployment

This project is static and can be hosted on GitHub Pages.

1. Push the project files to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Select the deployment branch and the repository root as the source.
4. Save and wait for GitHub Pages to publish the site.

The Open Graph URL currently points to `https://vinodsable.github.io/creator-portfolio-website/`. Update it if the repository or published URL changes.

## Configuration and content to review

- **Video entries:** Update the video IDs in the `videoItems` array in `script.js`. The current six entries share the same YouTube ID, so they currently open the same video.
- **Project links:** Replace the generic GitHub links in the project cards in `index.html` with the actual live demo and repository URLs.
- **Contact details:** Replace `contact@demo-creator.com` and the generic social profile links in `index.html` with the correct public contact details.
- **Formspree:** The form uses the endpoint currently present in `index.html`. Confirm that it belongs to the intended Formspree account before publishing.
- **Profile image:** Add the real image at `images/profile.jpg`.

## Verification notes

The JavaScript file passes a Node.js syntax check. The project files and local references were reviewed. A live browser session, external Formspree submission, YouTube playback, and deployed GitHub Pages behavior were not available for end-to-end verification.

## Author

Vinod Sable — [GitHub](https://github.com/vinodsable)

# creator-portfolio-website
A responsive personal portfolio website for a web developer and tech content creator, built with HTML, CSS, and JavaScript. Features interactive animations, YouTube video integration, dark-themed UI, and a contact form.
