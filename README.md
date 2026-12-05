# Muse Gallery

### ₊⊹ About

MUSE is a digital sanctuary created to slow down the contemporary gaze and celebrate the timeless beauty of classical painting. With a dramatic aesthetic inspired by great museums, the gallery invites you to contemplate the interplay of light, shadow, and human emotion across the centuries. Through a curatorial selection dedicated to six extraordinary masters—from Baroque pioneers to Symbolist visionaries—the space reveals the essence behind each brushstroke. Bringing together eighteen iconic works, MUSE transforms browsing into a moment of pure artistic inspiration.

https://github.com/user-attachments/assets/aab922f2-bbe2-4612-b083-e68a8b1f6e9c

---

### ★ Features

- Single-page website with four sections: Hero, About, Artists, and Gallery, with anchor-based navigation via the menu

- Fixed, transparent header over the hero image, which gains a dark, blurred background when scrolling

- Hero section with a large title, an SVG star, an italicized subtitle, and a pill-shaped button with an animated arrow on hover

- Artists section featuring six masters in a grid layout, each with a framed photo, name, and dates

- Hover effect on photos: subtle zoom, gentle darkening, and a short description revealed in the center of the frame

- Gallery section featuring 18 works—three per artist—with a thin frame, an italicized title, and a date

- Each artist’s works aligned at the same height, even when mixing horizontal and vertical images

- Each artist’s style and period highlighted between two decorative lines

- Background paintings in each section, with dark layers to keep the text legible

- Palette of earthy and bronze tones, with the Cormorant Garamond font used throughout the site

- Responsive layout that adapts to large, medium, and small screens

- Minimal JavaScript: just one short script for header behavior

---

### .ᐟ.ᐟ How It Works

1. **Structure:** The site consists of a single page. A fixed `<header>` contains the logo and menu, and the `<main>` includes four `<section>`: Hero (`#home`), About, Artists, and Gallery. The menu links point to each section’s `id` (`#about`, `#artists`, `#gallery`), and the Explore button takes you to About.

2. **Smart Header:** The header uses `position: fixed` and starts out transparent over the hero image. `script.js` monitors scrolling, and when `window.scrollY` exceeds 50px, it adds the `.scrolled` class. This gives the header a semi-transparent dark background with `backdrop-filter: blur()`, a subtle border, and reduced padding, with a `transition` to smooth the change. This prevents the content from overlapping with the menu when scrolling.

3. **Hero:** This section spans the entire screen (`min-height: 100vh`) and uses a single-column flexbox layout. The background combines a `linear-gradient` over the image, which darkens the left side and keeps the title legible. The star is an SVG drawn with `path` and colored with `fill`, and the title uses `clamp()` to adapt to the screen size. The button has a pill shape (`border-radius: 999px`), and on hover, it fills in and the arrow slides with `translateX()`.

4. **About:** This section uses a background image with a dark overlay. The text is centered using flexbox and `text-wrap: balance`, which balances the line lengths.

5. **Artists:** The six artists are arranged in a grid using `display: grid` and `repeat(3, 1fr)`. Each photo is inside a frame (`.artist-photo`) with `overflow: hidden` and `aspect-ratio: 3 / 4`. On hover, the image zooms in with `scale(1.08)`, and the description—which is overlaid with `position: absolute` and `inset: 0`—changes from `opacity: 0` to `1`, revealing the centered text inside the frame.

6. **Gallery:** Each artist has their own block (`.gallery-artist`) with three works. The line displaying the style and period, between two dashes, uses the `::before` and `::after` pseudo-elements with `flex: 1`. The three artworks are arranged side by side using flexbox, and each is given `flex: var(--ratio) 1 0%`, where `--ratio` is a CSS variable defined in the HTML with the image’s width-to-height ratio. Thus, both horizontal and vertical works have the same height in the row.

7. **Responsiveness:** The grids and spacing adapt using `clamp()` and `@media`. Below 800px, the artists are displayed in 2 columns and the Gallery works are stacked. Below 500px, the artists are displayed in 1 column.

8. **Fonts:** The site uses Cormorant Garamond, loaded via Google Fonts, with `serif` as a fallback. The `script.js` file is loaded with `defer`, so it runs only after the HTML is ready.

---

### ⚙️ Tech Stack

- **HTML5**
- **CSS3**
- **JavaScript (vanilla)**
- **Google Fonts:** Cormorant Garamond font

---

### 🖿 Project structure

```
muse-gallery/
├── assets/
├── index.html
├── style.css
├── script.js
└── README.md
```

---

### 📖 What i learned

- How to build a single-page website with sections linked to the menu via anchors (`href=“#about”` and `id=“about”`)

- How to pin the header with `position: fixed` and use JavaScript (`scroll` and `classList.toggle`) to change its style as the page scrolls

- How to use `backdrop-filter: blur()` and semi-transparent backgrounds so the content doesn’t blend into the menu

- How to place a dark layer over a background image by combining `linear-
gradient` and `url()` in the `background-image`

- How to create a hover effect on photos using `overflow: hidden`, `transform: scale()`, `position: absolute`, and `opacity`

- How to set up responsive grids with `display: grid`, `clamp()`, and `@media`

- How to use a CSS variable (`--ratio`) defined in HTML, along with `flex`, to align images of different aspect ratios to the same height

- How to draw decorative lines on both sides of text using `::before` and `::after`

- How to create a simple SVG with `path` and color it with `fill`
