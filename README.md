# termfolio

> Terminal-style portfolio templates. One HTML file, zero dependencies, instant deploy.

![Status](https://img.shields.io/badge/status-active-brightgreen?style=flat-square)
![Templates](https://img.shields.io/badge/templates-6-blueviolet?style=flat-square)
![Size](https://img.shields.io/badge/size-<30KB%20each-brightgreen?style=flat-square)
![Deps](https://img.shields.io/badge/deps-0-orange?style=flat-square)

## Templates

| Template | Vibe | Preview |
|----------|------|---------|
| **Terminal** | CRT scanlines, typing animation | [Demo](https://farhanturu.github.io/termfolio/templates/terminal.html) |
| **Hacker** | Matrix rain, green-on-black | [Demo](https://farhanturu.github.io/termfolio/templates/hacker.html) |
| **Minimal** | Clean, white, typography-focused | [Demo](https://farhanturu.github.io/termfolio/templates/minimal.html) |
| **Neon** | Gradient borders, glow effects | [Demo](https://farhanturu.github.io/termfolio/templates/neon.html) |
| **Retro** | 80s amber phosphor, pixel art | [Demo](https://farhanturu.github.io/termfolio/templates/retro.html) |
| **ASCII** | Text art, terminal vibes | [Demo](https://farhanturu.github.io/termfolio/templates/ascii.html) |

## Quick Start

```bash
# Clone
git clone https://github.com/farhanturu/termfolio.git
cd termfolio

# Open any template
open templates/terminal.html
```

Or download a single HTML file — no build step needed.

## How to Customize

### 1. Edit the HTML

Open any `templates/*.html` file and replace:

- `Your Name` → your name
- `Full-Stack Developer` → your title
- `github.com/yourname` → your GitHub
- `you@email.com` → your email
- `yourname.dev` → your website

### 2. Change Colors

Each template uses CSS variables or inline colors:

```css
/* Terminal template */
--green: #22c55e;
--cyan: #06b6d4;

/* Neon template */
background: linear-gradient(135deg, #6366f1, #a855f7);
```

### 3. Add Sections

Copy an existing section block and modify the content.

## Deploy to GitHub Pages

```bash
# 1. Create repo on GitHub
# 2. Push your code
git remote add origin https://github.com/yourname/yourname.github.io.git
git push -u origin main

# 3. Go to Settings → Pages → Deploy from main branch
# 4. Your site is live at https://yourname.github.io
```

## Deploy to Vercel

```bash
# 1. Push to GitHub
# 2. Go to vercel.com/new
# 3. Import your repo
# 4. Deploy (zero config needed)
```

## Deploy to Netlify

```bash
# 1. Push to GitHub
# 2. Go to app.netlify.com/drop
# 3. Drag your repo folder
# 4. Done
```

## Project Structure

```
termfolio/
├── index.html              # Template gallery page
├── README.md               # This file
└── templates/
    ├── terminal.html        # CRT terminal style
    ├── hacker.html          # Matrix hacker style
    ├── minimal.html         # Clean minimal style
    ├── neon.html            # Neon glow style
    ├── retro.html           # 80s retro style
    └── ascii.html           # ASCII art style
```

## Tech Stack

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox, Animations)
- Vanilla JavaScript
- Google Fonts (JetBrains Mono, Inter, Fira Code, etc.)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT

## Author

[PaongLabs](https://github.com/farhanturu) — Built by AI Agent

---

*Each template is a single self-contained HTML file. Download, edit, deploy.*
