# GitHub repository setup and upload

[English](GITHUB_UPLOAD.en.md) | [中文](GITHUB_UPLOAD.md)

These values can be entered on GitHub's new-repository page. The project uses the team copyright credit **Haoka Field Guide contributors**.

## Existing repository: align the license first

As checked on 2026-12-13, [`chuzaio/haoka-field-guide`](https://github.com/chuzaio/haoka-field-guide) contains only a short generated `README.md` and an **MPL-2.0** `LICENSE`. This package uses **MIT for code and CC BY 4.0 for original editorial/data contributions**. Use this order:

1. Open the repository's `LICENSE`, use its edit button to replace the entire text with this package's MIT `LICENSE`, and commit.
2. Replace the short repository README with this package's full `README.md` and commit.
3. Use `Add file` → `Upload files` to upload the **remaining files** to the repository root. Confirm that the repository then displays MIT.

Do not leave conflicting primary license files in the repository.

If you intentionally prefer MPL-2.0, first revise every license and contribution statement in this package to match it. This package has not been revised for MPL.

## Repository fields

| Field | Value |
| --- | --- |
| Repository name | `haoka-field-guide` |
| Description | `号卡地理志 | Open bilingual SIM & eSIM directory with pricing, activation, number-retention rules, and sources.` |
| Visibility | `Public` |
| Add README | Off; `README.md` is already included |
| Add .gitignore | `None`; this static site has no generated files to exclude |
| Choose a license | `None` during repository creation; the package already contains the MIT `LICENSE` |

Optional topics: `esim`, `sim-card`, `telecom`, `static-site`, `open-data`, `bilingual`.

## What to upload

For a new empty repository, extract the release ZIP, open the `haoka-field-guide` folder, and upload **all files inside it** to the repository root. For the existing repository above, replace `LICENSE` and `README.md` first, then upload the remaining files. Do not upload only the ZIP, and do not leave an extra `haoka-field-guide` directory inside the repository.

Website files: `index.html`, `en.html`, `app.js`, `styles.css`, `favicon.svg`, `data.json`, `data.en.json`.

Licensing and overview: `README.md`, `README.en.md`, `LICENSE`, `LICENSE-DATA.md`.

Contributor and release documents: `CONTRIBUTING.md`, `CONTRIBUTING.en.md`, `RELEASE_CHECKLIST.md`, `RELEASE_CHECKLIST.en.md`, `GITHUB_UPLOAD.md`, `GITHUB_UPLOAD.en.md`.

Detailed rights and content notices: `LEGAL_NOTICE.md`, `LEGAL_NOTICE.en.md`.

After upload, `README.md`, `LICENSE`, and `index.html` should appear directly at the repository root. Suggested first commit message: `Initial open-source release of Haoka Field Guide`.

## Licenses

GitHub should identify the root `LICENSE` as **MIT** for software, styles, and original graphics that contributors can license. `LICENSE-DATA.md` separately applies **CC BY 4.0** to original descriptions, translations, and data compilation that contributors can license. Third-party trademarks, external pages, and their original wording are outside these grants; the project claims no exclusive rights in plain facts.

If GitHub does not identify MIT, confirm that `LICENSE` is in the root and unchanged. There is no need to generate a second license file from GitHub's template.
