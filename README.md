# Keith Adorna, portfolio (variation 3)

A third take on Keith Adorna's one-page portfolio. It sits on a quiet drafting sheet: a faint grid inside a rounded frame, one teal accent and Figtree type. Plain HTML, CSS and JavaScript: no build step, no framework.

## What moves

- **Hero wheel:** on screens 960px and wider, the hero pins while you scroll. Eight Behance projects turn past on a dotted circle. The card leaving breaks up into dots; the next one comes in from a blur. Phones and tablets show the same cards as a swipeable row.
- **Since 2016:** the year rolls from 2016 to the current year like an odometer as you scroll, with a dotted bar filling under it. A strip of tools runs along below.
- **Dot portrait:** Keith's portrait is built from dots that fly into place as it scrolls into view.
- **What I build:** five service cards that turn in 3D. Drag them with the mouse, swipe on touch, or use the arrow keys.
- **Projects:** a list of all 23 projects with filters. Pointing at a row shows its Behance cover in the tilted card beside the list.
- **Testimonial:** Chris Duncan's video turns flat as it scrolls in. It is his YouTube Short; pressing play loads YouTube's player in the card. (Opened straight from your disk, the button opens YouTube in a new tab instead, because YouTube won't play inside a page with no web address. On GitHub Pages it plays in place.)
- **Closing heading:** "Got a funnel to build?" fills with ink as you scroll, and a line of italic text runs underneath.
- **Clock:** the corner shows the live time in Isabela.

Everything holds still for visitors who have asked their device for reduced motion. Without JavaScript, all content still shows.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page |
| `styles.css` | Page styles (imports `tokens.css` and `base.css`) |
| `tokens.css` | Colours, type, radii |
| `base.css` | Reset and shared base rules |
| `script.js` | Wheel, odometer, dot portrait, card deck, filters, preview, video, clock |
| `assets/behance/` | Behance covers, named by Behance project number |
| `assets/keith.jpg` | Portrait (the photo shown if the dots cannot draw) |
| `assets/keith-dots.js` | The portrait as dots, made from `keith.jpg` |
| `assets/chris-duncan.jpg` | The still frame shown before Chris's YouTube video plays |
