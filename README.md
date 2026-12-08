# Hamburger Menu UI Upgrade — Runnable Project

Recreation of the uploaded **“HAMBURGER MENU UI UPGRADE — HTML | CSS | JS”** video.

## What is included

### Basic Hamburger Menu
- Compact header with hamburger icon and `MyBrand`.
- Clicking the hamburger expands a simple navigation list.
- Home, About, Services, Portfolio and Contact links.
- Close icon replaces the hamburger while open.

### Premium Hamburger Menu
- Rounded white navigation card with soft shadow and purple brand label.
- Close/open button.
- Home, About, Services, Portfolio and Contact navigation items.
- Icon tiles, chevron arrows and highlighted active item.
- Settings row.
- Dark Mode switch.
- Active navigation item updates when clicked.
- Responsive layout and dark theme.

## Run locally

No build step or package installation required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
hamburger-menu-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Code visibly readable in the video

The editor panels show these identifiable HTML/CSS/JS fragments. Some tiny source text is not
legible enough to transcribe reliably, so this is a partial visual transcription rather than a
claim of complete original-source recovery.

### HTML visible

```html
<nav class="premium-nav">
  <span class="premium-active-bg"></span>
  <a href="#" class="premium-link"></a>
  <div class="premium-dropdown">
    <button class="premium-link dropdown-toggle">
      <span class="nav-icon"></span>
      <span>Services</span>
      <i class="dropdown-arrow"></i>
    </button>
    <div class="premium-dropdown-menu">
      <a href="#" class="service-item">
        <span class="service-icon"></span>
        <span class="service-content"></span>
        <span class="service-arrow"></span>
      </a>
    </div>
  </div>
</nav>
```

### CSS visible

```css
.premium-link {
  position: relative;
  padding: 20px 26px 20px 18px;
  border: 0;
  border-radius: 15px;
  background: transparent;
  color: var(--text);
  font: 500 14px "Poppins", sans-serif;
  text-decoration: none;
  cursor: pointer;
  transition: .3s ease;
}

.premium-active-bg {
  background: linear-gradient(135deg, #6c4df6, #8b6df8);
}

.premium-dropdown:hover .premium-dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translate(-50%, 0) scale(1);
}
```

### JavaScript visible

```javascript
const rect = link.getBoundingClientRect();
const navRect = nav.getBoundingClientRect();
activeBg.style.cssText =
  `left:${rect.left-navRect.left}px;width:${rect.width}px;opacity:1;`;
```

The source panels are small in the recording; only readable portions are transcribed above.
The complete runnable code in this project recreates the visible basic and premium hamburger
menu behavior and styling. It is a reconstruction, not a byte-for-byte copy of the original.
