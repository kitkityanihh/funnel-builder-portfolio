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

## Publish on GitHub Pages

1. Create a new public repository on GitHub. The name `<your-username>.github.io` gives you `https://<your-username>.github.io`; any other name such as `portfolio` also works.
2. Upload the **contents** of this folder, not the folder itself, so `index.html` sits at the top level. On github.com, choose **Add file**, then **Upload files**, drag everything in, and commit.
3. Open the repository's **Settings**, then **Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute the site is live at `https://<your-username>.github.io/` or `https://<your-username>.github.io/<repo-name>/`.

To use git instead of the upload page:

```
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Editing

- **Contact details:** they live in `index.html`. Search for `keithadorna@gmail.com` and `tel:`.
- **Hero wheel:** to change a project there, edit an `<li class="arc__card">` in the hero. Change its link, image, title and tag. Change the `/ 08` count if you add or remove one.
- **Project list:** to add a Behance project, copy one `<li class="list__row">` in the work section. Change the link, number, title, tag, `data-img`, `data-title` and `data-tag`. Save its cover as `assets/behance/<project number>.webp`. Give it a `data-cat` of `clickfunnels`, `shopify`, `wix` or `other`, then update the counts on the filter buttons, the heading and the nav.
- **Testimonial:** the video is YouTube Short `eDivqwcRkCY`. To use a different one, change the link and `data-yt` on `<a class="voice__play">` in `index.html`. To add a written quote beside Chris's video, put a short `<blockquote>` in the testimonial section. Use only words he said or wrote.
- **Portrait:** if you change `keith.jpg`, `keith-dots.js` must be rebuilt from it, or the old dots will show. Until then, you can delete the `keith-dots.js` script line in `index.html` and the plain photo will show instead.
