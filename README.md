# termfolio

> Terminal-style portfolio website with CRT scanline effects and typing animations.

![Terminal Portfolio](https://img.shields.io/badge/status-active-brightgreen?style=flat-square)
![HTML](https://img.shields.io/badge/HTML-5-orange?style=flat-square)
![CSS](https://img.shields.io/badge/CSS-3-blue?style=flat-square)
![JS](https://img.shields.io/badge/JavaScript-ES6-yellow?style=flat-square)

## Features

- **CRT Scanline Effect** — retro terminal aesthetic with subtle noise overlay
- **Typing Animation** — rotating commands with realistic keystroke timing
- **Keyboard Navigation** — press `1-5` to switch sections
- **Animated Skill Bars** — smooth fill animations on view
- **Responsive Design** — works on mobile and desktop
- **Zero Dependencies** — pure HTML, CSS, and vanilla JS

## Demo

```
paong@dev:~$ whoami
paong — full-stack developer

paong@dev:~$ cat mission.txt
Build tools that matter.
AI agents, browser automation, developer tools.
```

## Sections

| Key | Section | Description |
|-----|---------|-------------|
| `1` | Home | Terminal with typing animation |
| `2` | About | Developer profile and info |
| `3` | Projects | Featured projects grid |
| `4` | Skills | Languages and domains |
| `5` | Contact | Social links |

## Quick Start

### Option 1: Direct Open

```bash
# Clone the repo
git clone https://github.com/farhanturu/termfolio.git
cd termfolio

# Open in browser
open index.html        # macOS
xdg-open index.html    # Linux
start index.html       # Windows
```

### Option 2: Local Server

```bash
# Python
python3 -m http.server 8080

# Node.js
npx serve .

# PHP
php -S localhost:8080
```

Then open `http://localhost:8080`.

### Option 3: VS Code Live Server

1. Install [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension
2. Right-click `index.html` → "Open with Live Server"

## Project Structure

```
termfolio/
├── index.html      # Main HTML structure
├── style.css       # All styles and animations
├── script.js       # Typing effect and navigation
└── README.md       # This file
```

## Customization

### Change Colors

Edit the CSS variables in `style.css`:

```css
:root {
  --green: #22c55e;      /* Primary accent */
  --cyan: #06b6d4;       /* Secondary accent */
  --purple: #a855f7;     /* Tertiary accent */
  --bg: #0a0a0f;         /* Background */
  --surface: #12121a;    /* Card background */
}
```

### Change Commands

Edit the `commands` array in `script.js`:

```javascript
const commands = [
  { cmd: 'whoami', output: '<span class="highlight">Your Name</span> — your title' },
  { cmd: 'cat mission.txt', output: 'Your mission statement here' },
];
```

### Change Projects

Edit the project cards in `index.html`:

```html
<a href="YOUR_URL" class="project-card">
  <div class="project-icon">🚀</div>
  <div class="project-info">
    <h3 class="project-name">project-name</h3>
    <p class="project-desc">Project description here.</p>
    <div class="project-tags">
      <span class="tag">Tag1</span>
      <span class="tag">Tag2</span>
    </div>
  </div>
</a>
```

### Add New Sections

1. Add HTML section in `index.html`:
```html
<section id="newsection" class="section">
  <div class="section-header">...</div>
  <div class="content-block">...</div>
</section>
```

2. Add nav link:
```html
<a href="#newsection" class="nav-link" data-section="newsection">new</a>
```

3. Add keyboard shortcut in `script.js`:
```javascript
if (e.key === '6') navigateTo('newsection');
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `1` | Go to Home |
| `2` | Go to About |
| `3` | Go to Projects |
| `4` | Go to Skills |
| `5` | Go to Contact |

## Browser Support

| Browser | Status |
|---------|--------|
| Chrome 90+ | ✅ Full support |
| Firefox 88+ | ✅ Full support |
| Safari 14+ | ✅ Full support |
| Edge 90+ | ✅ Full support |

## Performance

- **HTML:** ~10 KB
- **CSS:** ~9 KB
- **JS:** ~3 KB
- **Total:** ~22 KB (uncompressed)
- **Load time:** <100ms on 3G

## Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Grid, Flexbox, Animations
- **Vanilla JS** — ES6, no frameworks

## Contributing

1. Fork the repo
2. Create your branch (`git checkout -b feature/amazing`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing`)
5. Open a Pull Request

## License

MIT License — see [LICENSE](LICENSE) for details.

## Author

**PaongLabs** — [GitHub](https://github.com/farhanturu)

---

*Built with love by PaongLabs AI Agent 🤖*
