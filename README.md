# TECHNOVA - Technical Fest Website

Web Technology Laboratory (BCSL504) - Assignment 1 (Technical Fest Website)
GSSS Institute of Engineering and Technology for Women, Mysuru - Dept. of CSE
USN: 4GW24CS080

## Pages
| File | Purpose |
|------|---------|
| `index.html` | Home: hero, live countdown, about, featured events, why participate, statistics, FAQ |
| `events.html` | Events schedule table + expandable event details |
| `register.html` | Registration form with JavaScript validation |
| `gallery.html` | Responsive gallery with fade-in, filter and lightbox |
| `contact.html` | Contact details, map placeholder, validated contact form |

## Technologies demonstrated
- **HTML5**: header, nav, main, section, article, aside, footer, table, forms, images, links
- **CSS3**: colour theme taken from the college letterhead (coral, plum, teal); external stylesheet (`css/style.css`), Grid, Flexbox, media queries, transitions, hover effects, CSS variables
- **JavaScript** (`js/script.js`): countdown timer, registration validation, contact validation, mobile navigation menu
- **jQuery** (`js/jquery-effects.js`): `animate()` progress meters and counters, `slideToggle()` accordion, `fadeIn()` gallery, lightbox

## Run locally
1. Unzip the folder.
2. Double-click `index.html` (internet needed for jQuery and Google Fonts), or in VS Code use the *Live Server* extension.

## Customise (easy to rebrand)
- Open `js/script.js` and edit the `CONFIG` block at the top: fest name, college, department, dates and venue. Text marked `data-fest` on every page updates automatically.
- The fest dates, venue, email, phone, address, social links and map are **placeholders**. Replace them with official details.
- Replace logo files in `images/` (`logo.png`, `college-logo.png`) and gallery images with real photographs (same file names).

## Host on GitHub Pages
1. Create a GitHub account and a new **public** repository (for example `technova`).
2. Upload the **contents** of this folder (so `index.html` is at the top level of the repository).
3. Go to *Settings > Pages*. Under *Build and deployment* choose *Deploy from a branch*, select `main` and `/ (root)`, then Save.
4. After a minute your site is live at `https://<your-username>.github.io/technova/`.

Netlify alternative: drag and drop this folder onto https://app.netlify.com/drop.

## Notes
- This is an academic demonstration. Forms are validated in the browser only; nothing is sent or stored and no payment is taken.
- Gallery images are original generated illustrations, not photographs of the college. `college-logo.png` and `college-letterhead.jpg` come from the college letterhead supplied by the student.
