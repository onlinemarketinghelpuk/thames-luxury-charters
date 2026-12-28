# Thames Luxury Charters: website templates

Static HTML preview of the eight templates for the SilverStripe to WordPress move. It covers all 104 pages that stay, plus a review page.

## Folders

| Path | What it holds |
|---|---|
| `site/` | The finished website. Open `site/index.html` in a browser, or deploy this folder |
| `site/review/` | Page plan, redirects and open questions for the client |
| `build/` | Python scripts that generate the pages from `content.json` |
| `design-system/MASTER.md` | Colours, type, components and rules |
| `page-plan.csv`, `redirects.csv` | The same lists as spreadsheets |

## Change something

- Colours and fonts: `site/css/brand.css`
- Layout: `site/css/site.css`
- Menus, forms, films and motion: `site/js/site.js`
- Page content and templates: `build/build.py`, then run the commands below. Do not edit the HTML in `site/` by hand, because the build overwrites it.

```
pip install beautifulsoup4 lxml
python build/build.py
python build/check.py
```

## Deploy on Vercel

Import this repository, set **Root Directory** to `site` and leave the build command empty. `site/vercel.json` holds the redirects and keeps the preview out of search engines.

Photos, films and PDFs load from the current TLC website, so that site must stay online while this preview is in use.
