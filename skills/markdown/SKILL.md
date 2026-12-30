---
name: nanofile-markdown
description: Declare the Markdown note format and syntax standards supported by NanoFile for reading, previewing, editing, and organizing local notes.
---

# NanoFile Markdown Note Standards

[English](#nanofile-markdown-note-standards) | [中文](#nanofile-markdown-笔记标准技能)

This skill declares the Markdown format and extension standards that NanoFile follows for local note previewing, editing, and outline/relation extraction. It does not add any new MCP tools or CLI commands.

## Supported Standards

- **Core specification**: Follows **CommonMark 0.31.2**.
- **Tables & formatting extensions**: Follows the four core **GFM (GitHub Flavored Markdown)** extensions (tables, strikethrough, task lists, and autolinks).
- **Safe HTML passthrough**: Supports common typography and layout tags while filtering unsafe scripts, inline event handlers, and dangerous URL protocols.
- **Compatible extensions**: Supports non-conflicting **Obsidian-style** note extensions (frontmatter, wikilinks and embeds, callouts, hidden comments, math formulas, diagram blocks, footnotes, and more), while intentionally keeping conflicting GitHub-specific extensions disabled (such as Issue references, user mentions, and shortcodes).
- **Related document formats**: Alongside standard Markdown note extensions, covers the companion Jupyter Notebook and JSON Canvas board ecosystems.

## Local Attachments, External Links, and External Platforms

- **Local attachments** (supports same-folder filenames, relative paths, and local absolute paths):
  - **Images**: Static images, animated GIFs, and SVGs with optional custom display width.
  - **Audio & video**: Inline playback for local audio and video files.
  - **Embedded documents**: Inline preview for local PDF and HTML pages.
  - **Other local files**: Direct links/cards for code, Office documents, 3D models, JSON Canvas boards, and cross-folder notes.
- **External links** (same reference syntax as local attachments):
  - **Remote media**: Direct preview/playback for remote images, audio, and video.
  - **Remote documents**: Inline preview for remote PDF, HTML, and Markdown documents.
- **External platforms** (standalone share links or official embed snippets render as native cards or players):
  - **Social posts**: X (Twitter), Weibo, WeChat Official Account, Instagram, Facebook.
  - **Presentations & design**: Speaker Deck, Figma, CodePen.
  - **Audio platforms**: SoundCloud, Spotify.
  - **Video platforms**: YouTube, Bilibili, Vimeo, TikTok, Loom.

## Companion Skills

- Pair with [`skills/files`](../files/SKILL.md) (`read_file_content`, `write_file_content`, `get_file_outline`) to read/write note content and extract outlines, frontmatter, relations, backlinks, external links, and footnotes.
- Pair with [`skills/metadata`](../metadata/SKILL.md) (`get_item_metadata`, `get_item_property`, `get_media_metadata`) to inspect frontmatter and note relation fields.

## Note Examples

- English example: [`markdown_example_en.md`](markdown_example_en.md)
- 中文示例：[`markdown_example_zh_cn.md`](markdown_example_zh_cn.md)

---

# NanoFile Markdown 笔记标准技能

本技能用于向 AI 助手声明 NanoFile 在本地笔记预览、编辑与结构提取中遵循的 Markdown 格式与扩展标准，不新增独立 MCP 工具或 CLI 命令。

## 支持的标准范围

- **基础规范**：遵循 **CommonMark 0.31.2** 通用 Markdown 标准。
- **主流表格与排版扩展**：遵循 **GFM（GitHub Flavored Markdown）** 四项核心扩展（表格、删除线、任务列表、自动链接）。
- **安全 HTML 透传**：支持常用排版语义标签，并自动过滤不安全的脚本、事件与危险链接协议。
- **兼容扩展生态**：兼容无冲突的 **Obsidian 风格** 扩展能力（属性头、双链与资源嵌入、提示框、隐藏注释、数学公式、流程图块与脚注等）；刻意保持禁用易与常规文本冲突的 GitHub 专属扩展（如 Issue 编号引用、用户提及与短码）。
- **关联文档格式**：除常见 Markdown 笔记扩展名外，配套覆盖 Jupyter 笔记本与 JSON Canvas 白板文档生态。

## 本地附件、外部链接与外部平台

- **本地附件内容**（支持同目录文件名、相对路径或本地绝对路径）：
  - **图片**：静态图片、动态 GIF、SVG 等内嵌展示，支持自定义显示宽度。
  - **音视频**：音频与视频文件内嵌播放。
  - **文档内嵌**：本地 PDF 与 HTML 页面直接内嵌预览。
  - **其他本地文件**：代码、Office 文档、三维模型、JSON Canvas 白板与跨目录笔记链接/卡片点击直达。
- **外部链接内容**（与本地附件使用一致的引用方式）：
  - **远程媒体**：外部图片、外部音频与外部视频直接预览播放。
  - **远程文档**：外部 PDF、HTML 与 Markdown 文档内嵌预览。
- **外部平台**（粘贴分享链接单独成行或使用官方分享嵌入代码即可呈现对应卡片或播放器）：
  - **社交动态**：X（Twitter）、微博、微信公众号、Instagram、Facebook。
  - **演示与设计**：Speaker Deck、Figma、CodePen。
  - **音乐平台**：SoundCloud、Spotify。
  - **视频平台**：YouTube、Bilibili、Vimeo、TikTok、Loom。

## 协作方式

- 读取、写入笔记正文或提取大纲、属性头、正向关联、反向链接、外部链接与脚注时，配合 [`skills/files`](../files/SKILL.md) 中的 `read_file_content`、`write_file_content`、`get_file_outline` 使用。
- 按字段读取笔记属性头与关联信息时，配合 [`skills/metadata`](../metadata/SKILL.md) 中的 `get_item_metadata`、`get_item_property`、`get_media_metadata` 使用。

## 笔记示例

- English example: [`markdown_example_en.md`](markdown_example_en.md)
- 中文示例：[`markdown_example_zh_cn.md`](markdown_example_zh_cn.md)
