# QAFYS 2026 Recap

A responsive, cinematic recap website with a modern Islamic-inspired visual direction. Built with plain HTML, CSS, and JavaScript so it can be hosted free with GitHub Pages.

## What's included

- Cinematic hero and story sections
- Year highlights timeline
- Filterable photo/video gallery
- Video modal for a local MP4 recap
- Responsive mobile navigation
- Subtle reveal animations and reduced-motion support

## Preview locally

Open `index.html` in a browser. For the best local preview, use VS Code's Live Server extension or run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Add your photos

1. Put your photos in `assets/images/`.
2. Open `index.html`.
3. Find each gallery card and replace its `<span class="gallery-placeholder ...">...</span>` with an image, for example:

```html
<img class="gallery-photo" src="assets/images/fundraiser-stage.jpg" alt="QAFYS annual fundraiser">
```

4. Add this CSS rule to `styles.css`:

```css
.gallery-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .5s;
}
.gallery-card:hover .gallery-photo { transform: scale(1.045); }
```

Use descriptive filenames and meaningful alt text. Only publish photos you have permission to share.

## Add your recap video

1. Put your MP4 in `assets/videos/` and name it `2026-recap.mp4`, or change the `data-media` value on the video card in `index.html`.
2. Keep the video reasonably compressed so the site loads well on phones.
3. If you prefer YouTube or Vimeo, replace the modal video logic in `script.js` with an iframe embed and use the platform's privacy settings appropriately.

## Customize the timeline

The four starter timeline entries are intentionally broad placeholders. Replace their titles, descriptions, and labels with confirmed QAFYS 2026 milestones and dates. Avoid publishing estimated fundraising totals, attendance numbers, or claims that have not been verified.

## Publish with GitHub Pages

1. Create a public repository named `2026Recap-QAFYS`.
2. Upload the contents of this folder to the repository's root (so `index.html` is at the top level).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then save.
6. Wait for GitHub Pages to finish deploying. The site URL will appear in the Pages section.

## Before launch

- Replace all gallery placeholders with approved QAFYS photos/video.
- Confirm every timeline entry and the Qur'an translation/reference with your preferred source.
- Add QAFYS's official logo and any approved contact/social links if desired.
- Test the site on a phone and desktop.
