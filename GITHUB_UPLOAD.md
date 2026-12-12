# GitHub 建仓与上传信息

[中文](GITHUB_UPLOAD.md) | [English](GITHUB_UPLOAD.en.md)

下面的内容可直接填写到 GitHub 新建仓库页面。项目版权署名采用团队形式：**Haoka Field Guide contributors**。

## 已创建的仓库：先统一许可

截至 2026-12-13，[`chuzaio/haoka-field-guide`](https://github.com/chuzaio/haoka-field-guide) 只有自动生成的简短 `README.md` 和 **MPL-2.0** `LICENSE`。本发布包采用的是 **MIT（代码）＋ CC BY 4.0（原创资料）**。请按以下顺序处理：

1. 打开仓库中的 `LICENSE`，用编辑按钮将全文替换为本包 `LICENSE` 的 MIT 正文并提交。
2. 同样用本包完整的 `README.md` 替换仓库现有简短 README 并提交。
3. 通过 `Add file` → `Upload files` 上传包内**其余文件**到仓库根目录，提交后确认首页显示 MIT。

不要同时保留两个相互冲突的主许可文件。

若你决定改用 MPL-2.0，应先统一修改本包中所有许可声明与贡献说明；当前包未做这一改动。

## 建仓字段

| 字段 | 填写内容 |
| --- | --- |
| Repository name | `haoka-field-guide` |
| Description | `号卡地理志 | Open bilingual SIM & eSIM directory with pricing, activation, number-retention rules, and sources.` |
| Visibility | `Public` |
| Add README | 不勾选；项目已有 `README.md` |
| Add .gitignore | `None`；当前静态站无需生成文件排除规则 |
| Choose a license | 创建仓库时选 `None`；上传包内已有 MIT `LICENSE`，避免生成第二份 |

可选 Topics：`esim`、`sim-card`、`telecom`、`static-site`、`open-data`、`bilingual`。

中文简介备用：`开放的号码卡资料目录，按国家整理实体 SIM 与 eSIM 的价格、开卡条件和保号规则，并附来源链接。`

## 应上传的内容

如果是全新空仓库，解压发布包，进入 `haoka-field-guide` 文件夹，**选中其中所有文件**并上传到仓库根目录。若使用上面已建的仓库，则先替换 `LICENSE` 和 `README.md`，再上传其余文件。不要只上传 ZIP，也不要让仓库根目录下再多一层 `haoka-field-guide` 文件夹。

必需的站点文件：`index.html`、`en.html`、`app.js`、`styles.css`、`favicon.svg`、`data.json`、`data.en.json`。

必需的开源文件：`README.md`、`LICENSE`、`LICENSE-DATA.md`。

建议一并上传：`README.en.md`、`CONTRIBUTING.md`、`CONTRIBUTING.en.md`、`RELEASE_CHECKLIST.md`、`RELEASE_CHECKLIST.en.md`、`GITHUB_UPLOAD.md`、`GITHUB_UPLOAD.en.md`、`LEGAL_NOTICE.md`、`LEGAL_NOTICE.en.md`。

上传后仓库首页应直接列出 `README.md`、`LICENSE` 和 `index.html`，并显示 README 内容。初次提交说明可填写：`Initial open-source release of Haoka Field Guide`。

## 许可说明

- 仓库主页识别出的主许可应为 **MIT**，来自根目录的 `LICENSE`，覆盖项目有权授权的程序代码、样式与原创图形。
- `LICENSE-DATA.md` 单独说明有权授权的原创资料整理、翻译和说明文字采用 **CC BY 4.0**。
- 第三方商标、外部来源网页及其原文不属于上述授权范围。项目的事实性数据不被主张排他权。

如果 GitHub 没有识别出 MIT，先确认 `LICENSE` 位于仓库根目录且内容未被更改；不需要再通过网页模板生成一份许可证。
