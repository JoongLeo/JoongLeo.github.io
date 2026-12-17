# Jihong Li · 李季鸿

[Visit my homepage](https://joongleo.github.io/) · [Publications](https://joongleo.github.io/#publications) · [Google Scholar](https://scholar.google.com/citations?user=4uFTfOQAAAAJ&hl=en)

I’m a Ph.D. student at Nankai University and a member of the [π Research Group](https://pi-lab.xyz/). I work on generative models and computational photography, with a focus on visual generative models and multimodal large language models.

This repository contains my English and Chinese academic homepage. It runs on GitHub Pages using plain HTML, CSS and JavaScript. All images, icons and video are served locally. The site has no build step, external scripts or analytics.

## Local preview

Open [index.html](index.html) directly for a quick preview. To test media loading and shared language and theme preferences across pages, run the following command from the repository root with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` and press Ctrl+C in the terminal to stop the server.

## Editing the site

| File | What to edit |
| --- | --- |
| [index.html](index.html) | Profile, news, papers, education, honors, contact links and sharing metadata |
| [css/style.css](css/style.css) | Layout, typography, light and dark colors, responsive styles and image previews |
| [js/site.js](js/site.js) | Language and theme settings, navigation, scroll progress, image viewer and video comparison |
| [bibtex/](bibtex/) and [js/citation.js](js/citation.js) | Citation entries, return links and clipboard support |
| [assets/](assets/) | Photos, school emblems, publication figures and the comparison video |

### Content and translations

- Keep English text and its Chinese translation together. Use `data-zh` for plain text. For text containing links or emphasis, use paired `.localized` elements with `lang="en"` and `lang="zh-CN"`.
- Insert new items at the top of `#news .timeline` and use `YYYY-MM` in the `datetime` attribute. When adding an honor, check both News and Awards.
- Add papers in reverse chronological order. Give each `.publication` a unique `id`, a `data-date` in `YYYY-MM` format and a `data-first-author` matching the published name. The first-author sort option appears when the list includes both first-author and co-authored papers.
- Check titles, author order and arXiv identifiers against the paper. Keep the title and author list in the original language. Link verified author profiles and leave other names as plain text. Open external web links with `target="_blank" rel="noopener noreferrer"`.
- Copy an existing file in [bibtex/](bibtex/) for each new citation. Link the paper to that file and set the citation’s return link to `../index.html#<paper-id>`. If clipboard access is unavailable, the copy button selects the entry for manual copying.

### Photos and media

- [ljh.jpeg](assets/ljh.jpeg) is the full-size portrait used for zoom and social sharing. Its derivatives are `portrait.webp` (540 × 540), `avatar.png` (180 × 180 touch icon) and `favicon.png` (64 × 64 tab icon). Preserve the full framing when exporting. Update the image URLs and cache versions in the homepage and both citation pages when replacing them.
- The navigation logo uses [logo.webp](assets/logo.webp), exported from [logo.png](assets/logo.png). The portrait and logo load first. Larger still images load when a viewer opens.
- **[3D-USE](https://bilityniu.github.io/3D-USE/)** compares [Stage 1](https://bilityniu.github.io/3D-USE/media/enhancement/curasao/stage1.mp4) on the left with [3D-USE](https://bilityniu.github.io/3D-USE/media/enhancement/curasao/3d-use.mp4) on the right. The [local MP4](assets/3d-use-comparison.mp4) stores the two synchronized 600 × 400 views side by side. It loops the Curasao sequence from 00:02 to 00:07 and back. Matching WebP and JPEG frames provide static previews and a fallback.
- The comparison starts when at least 20% of the thumbnail is visible and pauses when it leaves view or the tab is hidden. Visitors who prefer reduced motion or use a supported data-saving mode can start playback manually. Drag the divider, or focus the slider and use the arrow keys. Click the thumbnail to enlarge it.
- **[ViDA-UGC](https://arxiv.org/abs/2508.12605)** uses a WebP preview of the paper’s [data structure figure](https://arxiv.org/html/2508.12605v1/data.png). The viewer opens the [full PNG](assets/vida.png).

## Before publishing

1. Check both languages and themes on narrow and wide screens. Test section navigation, the scroll indicator and the return-to-top button.
2. Open the portrait and both publication previews. Test dragging, pausing, resuming and closing with Escape or a click outside the image.
3. Check each paper’s links, BibTeX entry, copy button and return link.
4. Run `git diff --check` and `git status --short`. Include all referenced files, especially new scripts and media, in the same release. After GitHub Pages deploys, verify the live homepage and the image URL in `og:image`.

## Credits

The university emblems are optimized copies of the official [Nankai University emblem](https://nankai.edu.cn/_upload/article/images/77/1f/a7852bfa49c3bdea0f4564630e66/c658ec37-5315-4c7c-b5d5-aee3e3e570d3.jpg) and [Hainan University visual identity](https://www.hainanu.edu.cn/xywh/hdVI.htm) assets.

An earlier version of this site used a template by [Zheng-Peng Duan](https://adam-duan.github.io/), with thanks to [Xin Jin](https://srameo.github.io/) and [Nicklas Hansen](https://www.nicklashansen.com/).
