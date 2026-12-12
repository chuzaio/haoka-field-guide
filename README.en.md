# Haoka Field Guide / 号卡地理志

[English](README.en.md) | [中文](README.md)

Haoka Field Guide is a Chinese and English directory of physical SIM and eSIM plans with phone numbers, organized by country and region. It brings together pricing, validity periods, activation requirements, roaming conditions, number-retention rules, and source links for research and comparison.

## Features and data scope

- Chinese and English static pages, with filters for country, continent, SIM format, number features, and review status.
- Product details, a quick reference for keeping numbers active, comparison of up to three plans, CSV export, and a print view.
- A bilingual activation and roaming notice on page load, reminding readers to check carrier-specific regional restrictions.
- Local reference-currency calculations in the browser; no external CDN or third-party API is required at runtime.
- The initial data snapshot is dated **2026-12-12** and contains **101** countries or regions and **300** product entries. Coverage is incomplete, and both the data and counts may change.

Coverage is incomplete. Prices, eligibility conditions, and entry counts may change as the project is maintained. The project independently compiles public information and is not officially affiliated with or authorized by the listed carriers or brands. Current carrier terms, actual account status, and applicable local requirements determine whether a plan can be purchased, activated, used for roaming, or kept active.

## Files

| Files | Purpose |
| --- | --- |
| `index.html`, `en.html` | Chinese and English pages |
| `app.js`, `styles.css`, `favicon.svg` | Interactions, styles, and site graphic |
| `data.json`, `data.en.json` | Structured entries and source links in each language |
| `LICENSE`, `LICENSE-DATA.md` | Software and original editorial/data licensing |
| `LEGAL_NOTICE.md`, `LEGAL_NOTICE.en.md` | Detailed rights and content notices in both languages |
| `README.md`, `README.en.md` | Full Chinese and English introductions |
| `CONTRIBUTING.md`, `CONTRIBUTING.en.md` | Contribution guidelines |

## Run locally

This is a static website with no build step. Publish this directory as the static server root and preserve the relative paths between the HTML, JSON, JavaScript, and stylesheet files. For a local preview with Python 3, run:

```sh
python3 -m http.server 8000
```

Visit `http://localhost:8000/` for Chinese or `http://localhost:8000/en.html` for English. Opening an HTML file directly through `file://` may prevent the browser from loading the JSON datasets.

For static hosting, publish this directory as the site root without a build command. Keep `index.html` and both JSON files in the same published directory.

## Update an entry

An entry must describe a **specific product or plan**, not an entire carrier. Review both language datasets together. Include source URLs, local prices and periods, applicable conditions, the checked date, and any unresolved questions. Summarize source terms in your own words rather than copying long passages. See [CONTRIBUTING.en.md](CONTRIBUTING.en.md).

## Licensing and third-party rights

- Software, styles, and original graphics that contributors have the right to license: **MIT**, see [LICENSE](LICENSE).
- Original editorial text, translations, and selection or arrangement of data that contributors have the right to license: **CC BY 4.0**, see [LICENSE-DATA.md](LICENSE-DATA.md).
- Third-party names, trademarks, external pages, and their original wording are not licensed by this project. The project does not claim exclusive rights in plain facts.

Some initial material was prepared with AI assistance and may contain errors or outdated information. Source links and “verified” labels describe the review at the time of compilation; they do not guarantee continuing validity or third-party republication rights.

For more detail about third-party rights, source use, reliance, and complaints, read the [Rights and Content Notice](LEGAL_NOTICE.en.md). That notice does not amend the MIT or CC BY 4.0 license terms.

## Corrections and contact

Corrections, source updates, translations, and code changes follow the [contribution guidelines](CONTRIBUTING.en.md). Report specific entry errors through repository Issues; use Discussions for general questions and maintenance suggestions. Share personal information or non-public evidence only through a private contact channel listed on the site.
