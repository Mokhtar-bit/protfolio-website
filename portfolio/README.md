# Portfolio Website

A modern, single-page portfolio built with pure HTML/CSS/JS. Dark theme, glassmorphism cards, scroll animations, and fully responsive.

## Quick Start

Open `index.html` in your browser — no build step required.

## Customization

### Personal Info
Open `index.html` and replace:

| Search for | Replace with |
|---|---|
| `Your Name` | Your actual name |
| `Your Photo` | Your photo path |
| `hello@example.com` | Your email |
| `San Francisco, CA` | Your location |
| `Building digital experiences` | Your tagline |

### Projects
Each `.project__card` block contains:
- `project__title` — project name
- `project__desc` — short description
- `project__tag` — technology tags (add/remove as needed)
- `project__link` — demo and GitHub URLs
- `style="background: ..."` on `.project__img` — change the gradient color

### Profile Photo
Replace the SVG placeholder in the About section with an `<img>` tag:
```html
<img src="images/your-photo.jpg" alt="Your Name" style="width:100%;height:100%;object-fit:cover;" />
```

### Project Screenshots
Replace each `.project__img-inner` content with an actual screenshot:
```html
<img src="images/project-1.jpg" alt="Project Name" style="width:100%;height:100%;object-fit:cover;" />
```

### Social Links
Find `.contact__social-link` entries and update the `href` attributes with your profile URLs.

### Skills
Adjust skill names and percentages in the `.skills__fill` `data-width` attributes.

### Colors
The color scheme uses CSS custom properties in `:root`. Main values to change:
- `--clr-accent-1` (purple accent)
- `--clr-accent-2` (cyan accent)

## File Structure

```
portfolio/
├── index.html       Main HTML
├── css/style.css    All styles
├── js/main.js       Interactions & animations
├── images/          Placeholder assets
└── README.md        This file
```

## Deploy

Upload the `portfolio/` folder to any static host:
- **GitHub Pages** — push to a repo, enable Pages
- **Netlify** — drag & drop the folder
- **Vercel** — point to the folder
- Any web server — just serve the directory
