# Thames Luxury Charters: website templates

Static HTML preview of the eight templates for the SilverStripe to WordPress move. It covers all 104 pages that stay, plus a review page.

## Folders

| Path | What it holds |
|---|---|
| `site/` | The finished website. Open `site/index.html` in a browser, or deploy this folder |
| `site/review/` | Page plan, redirects and open questions for the client |
| `build/` | Python scripts that generate the pages from `content.json` |
| `site/homes/` | The eight home page designs side by side. Home 1 is `site/index.html`, the others are `site/home-2/` to `site/home-8/` |
| `build/3d/` | Source of the 3D scenes on Home 2 to Home 5, Home 7 and Home 8 |
| `design-system/MASTER.md` | Colours, type, components and rules |
| `page-plan.csv`, `redirects.csv` | The same lists as spreadsheets |

## Change something

- Colours and fonts: `site/css/brand.css`
- Layout: `site/css/site.css`
- Menus, forms, films and motion: `site/js/site.js`
- Home page designs 2 to 8: `build/homes.py`, `site/css/homes.css` and `site/js/homes.js`. Pictures for the comparison page: `build/shots/`
- 3D scenes: `build/3d/src/`, see below
- Photo descriptions (alt text): `build/alt.json`, by file name. Landmark texts on Pier information: `build/landmarks.json`
- Page content and templates: `build/build.py`, then run the commands below. Do not edit the HTML in `site/` by hand, because the build overwrites it.

```
pip install beautifulsoup4 lxml
python build/build.py
python build/check.py
```

### 3D scenes

Only needed after a change in `build/3d/src/`. This writes `site/js/scenes.js`; run `python build/build.py` afterwards.

```
cd build/3d
npm install
npm run build
```

The scenes use three.js (MIT licence). They load after the page. Without WebGL, without JavaScript or on a data saver connection, the pages show photographs instead.

## Deploy on Vercel

Every push to `main` goes live. The root `vercel.json` tells Vercel that the website is the `site` folder; the build writes it, along with the redirects and the setting that keeps the preview out of search engines.

Photos, films and PDFs load from the current TLC website, so that site must stay online while this preview is in use.
