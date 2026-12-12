# 号卡地理志 / Haoka Field Guide

[中文](README.md) | [English](README.en.md)

按国家和地区查询带号码的实体 SIM 与 eSIM：比较运营商、原币价格、有效期、开卡条件和保号规则，并附资料来源。

> GitHub 仓库简介：`号卡地理志 | Open bilingual SIM & eSIM directory with pricing, activation, number-retention rules, and sources.`

**English:** An open, bilingual directory of physical SIM and eSIM plans with phone numbers, including pricing, activation requirements, number-retention rules, and source links.

## 项目概况

- 中英文静态页面，可按国家、洲、卡型、号码功能和资料状态筛选。
- 产品详情、保号速查、最多三项并排对比、CSV 导出及打印视图。
- 浏览器本地计算参考汇率；页面运行时无需外部 CDN 或第三方 API。
- 初始资料快照日期为 **2026-12-12**，包含 **101** 个国家或地区、**300** 条产品资料。数量和条款会随着维护变化。

这里的资料仅供查询。价格、开卡资格、漫游、通信功能及保号政策可能变化，办理前应以运营商的最新条款和实际账户显示为准。项目与所列品牌没有官方隶属或授权关系。

## 文件结构

| 文件 | 用途 |
| --- | --- |
| `index.html`、`en.html` | 中英文页面 |
| `app.js`、`styles.css`、`favicon.svg` | 交互、样式和站点图形 |
| `data.json`、`data.en.json` | 对应语言的结构化资料与来源 |
| `LICENSE`、`LICENSE-DATA.md` | 程序与原创资料的许可范围 |
| `LEGAL_NOTICE.md`、`LEGAL_NOTICE.en.md` | 中英文详细权利与内容声明 |
| `README.en.md` | 完整英文项目介绍 |
| `CONTRIBUTING.md`、`CONTRIBUTING.en.md` | 中英文贡献规范 |
| `RELEASE_CHECKLIST.md`、`RELEASE_CHECKLIST.en.md` | 首次公开发布前的权属和内容核查 |
| `GITHUB_UPLOAD.md`、`GITHUB_UPLOAD.en.md` | 中英文 GitHub 建仓与上传清单 |

## 本地运行

这是无需构建的静态站。用任意 HTTP 静态服务器服务本目录，然后打开 `index.html` 或 `en.html`。例如已安装 Python 3 时：

```sh
python3 -m http.server 8000
```

随后访问 `http://localhost:8000/`。直接双击 HTML 使用 `file://` 打开时，浏览器可能阻止读取 JSON 数据。

部署到静态网站托管服务时，以本目录作为发布根目录，无需构建命令；`index.html` 与两份 JSON 必须位于同一发布目录。

## 更新资料

每条产品记录都应对应**具体产品或套餐**，而不是笼统的运营商品牌。更新时同时核对中英文数据、官方来源 URL、价格与周期、适用条件、核查日期和待确认项。不要直接复制运营商网页的长段文字。详细要求见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可与第三方权利

- 网页程序代码、样式及项目有权授权的原创图形：**MIT**，见 [LICENSE](LICENSE)。
- 项目有权授权的原创说明文字、翻译、资料选择与编排：**CC BY 4.0**，见 [LICENSE-DATA.md](LICENSE-DATA.md)。
- 第三方品牌名称和商标、外部网页及其原文不因本项目的许可而获得授权。单纯事实也不被本项目主张排他权。

初始内容包含 AI 辅助整理。来源链接和“已核验”状态不代表每条资料一直有效，也不等于第三方授予转载许可。首次公开仓库前请完成 [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md)。

第三方权利、来源使用、用户依赖和投诉处理的详细说明见 [项目权利与内容声明](LEGAL_NOTICE.md)。该说明不改变 MIT 或 CC BY 4.0 的许可条款。

## 纠错与联系

发现资料错误、失效链接或权利问题时，请指出国家、产品、问题字段及来源依据。站点当前提供联系邮箱；建仓库后也可启用 GitHub Issues 作为公开纠错渠道。
