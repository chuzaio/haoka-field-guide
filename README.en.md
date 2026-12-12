# Haoka Field Guide / 号卡地理志

[English](README.en.md) | [中文](README.md)

Explore physical SIM and eSIM plans that include phone numbers, organized by country and region. Compare carriers, prices in local currencies, validity periods, activation requirements, and number-retention rules, with links to source material.

**Suggested GitHub description:** `号卡地理志 | Open bilingual SIM & eSIM directory with pricing, activation, number-retention rules, and sources.`

## What the project offers

- Chinese and English static pages, with filters for country, continent, SIM format, number features, and review status.
- Product details, a quick reference for keeping numbers active, comparison of up to three plans, CSV export, and a print view.
- Local reference-currency calculations in the browser; no external CDN or third-party API is required at runtime.
- The initial data snapshot is dated **2026-12-12** and contains **101** countries or regions and **300** product entries. Coverage is incomplete, and both the data and counts may change.

This directory is for reference. Prices, eligibility, roaming, telecom features, and number-retention policies can change. Check the carrier's current terms and your account before purchasing or renewing. The project is independent of the listed brands and has no official affiliation or authorization from them.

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
| `RELEASE_CHECKLIST.md`, `RELEASE_CHECKLIST.en.md` | Checks before public release |
| `GITHUB_UPLOAD.md`, `GITHUB_UPLOAD.en.md` | Repository setup and upload instructions |

## Run locally

There is no build step. Serve this directory with any static HTTP server, then open `index.html` or `en.html`. If Python 3 is installed, for example:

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

Some initial content was prepared with AI assistance. Source links and “verified” labels do not guarantee that an entry remains current or that a third party has granted republication rights. Before the first public release, review [RELEASE_CHECKLIST.en.md](RELEASE_CHECKLIST.en.md).

For more detail about third-party rights, source use, reliance, and complaints, read the [Rights and Content Notice](LEGAL_NOTICE.en.md). That notice does not amend the MIT or CC BY 4.0 license terms.

## Corrections and contact

For an inaccurate entry, broken link, or rights concern, identify the country, product, affected field, and supporting source. The site currently lists a contact email; GitHub Issues can also be enabled after the repository is created.
