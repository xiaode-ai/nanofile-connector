---
title: "NanoFile Note Example"
tags: [NanoFile, Markdown, Notes]
updated: 2026-12-30
# YAML comments do not affect outline extraction
---

# NanoFile Note Example

%% Block hidden comment: visible only in text edit mode and automatically hidden in preview. %%

> A concise, intuitive local note example covering all supported core and extended syntax.

- Quick links: [Basic Formatting](#1-basic-formatting) · [Lists & Tasks](#2-lists-and-task-lists) · [Tables](#3-table-example) · [Callouts](#5-callouts) · [Media & Platforms](#6-local-attachments-external-links-and-external-platforms) · [Math & Links](#7-formulas-diagrams-wikilinks-and-footnotes)
- Sibling note links: [中文示例](markdown_example_zh_cn.md) · [Jump to Chinese list section](markdown_example_zh_cn.md#2-列表与任务清单) · [[markdown_example_zh_cn|Open Chinese example]]

---

## Table of Contents

[TOC]

---

## 1. Basic Formatting

Setext Heading Level 1
======================

Setext Heading Level 2
----------------------

### Heading Level 3
#### Heading Level 4
##### Heading Level 5
###### Heading Level 6

- **Paragraphs & hard line breaks**: A single newline wraps cleanly, a blank line starts a new paragraph, or end a line with two spaces  
  or a backslash `\`\
  or use a `<br>` tag to force a line break.
- **Emphasis & inline code**: Supports **bold**, __double-underscore bold__, *emphasis* (standard italic syntax is supported and rendered upright under NanoFile's upright reading style), ***combined emphasis***, ==highlight==, ~~strikethrough~~, `inline code`, and ``nested `backtick` sample``; inline comments %%edit-only%% are hidden in preview.
- **Escapes & HTML entities**: \*\*literal asterisks\*\*, \[brackets\], \| pipe; entities &copy; &reg; &mdash; &rarr; &#10003;.
- **Links & autolinks**: Titled link [CommonMark](https://spec.commonmark.org/0.31.2/ "CommonMark Spec"), reference link [GFM][gfm-spec], bare URL https://spec.commonmark.org/0.31.2/, angle-bracket link <https://github.github.com/gfm/>, and email <mailto:hello@example.com>.

> First-level blockquote with **bold** and ==highlight==.
>
> > Second-level nested quote:
> > - Mixes lists and `inline code`
> >
> > > Third-level deep quote.

```typescript
export function greet(name: string): string {
  return `Hello, ${name}!`;
}
```

```json
{ "note": "example", "supported": true }
```

    Indented 4-space code block: **not** parsed as bold, %%percent markers stay literal%%.

---

## 2. Lists and Task Lists

1. First-level ordered item
   - Second-level unordered item A
     1. Third-level ordered item
        * Fourth-level unordered leaf item
     2. Third-level ordered item (loose multi-paragraph item)

        Second paragraph with a nested code block:

        ```json
        { "levels": 4 }
        ```

   - Second-level unordered item B

5. Custom starting number 5
6. Continuing item 6

- [x] Completed task
  - [x] Completed subtask
    - [ ] Third-level pending task
    - [x] Third-level completed task
  - [ ] Pending subtask
    1. Ordered item under a task

---

## 3. Table Example

| Module | Left-aligned Description | Centered Status | Right-aligned # |
|:---|:---|:---:|---:|
| Basic formatting | Headings, paragraphs, quotes, code, and highlights | ==Supported== | 1 |
| Lists & tasks | Multi-level nesting, custom start, checkboxes | **Supported** | 2 |
| Extensions | Callouts, formulas, diagrams, and footnotes | ~~Legacy~~ Updated | 3 |

| # | Category | Format | Preview Mode | Status | Note |
|:---:|:---|:---|:---|:---:|:---|
| 01 | Notes | `.md` / `.markdown` | Preview / Text | Supported | Outline & wikilinks |
| 02 | Notebooks | `.ipynb` | Preview / Code | Supported | Cell layout preserved |
| 03 | Canvas | `.canvas` | Preview / Code | Supported | Linked node board |

---

## 4. Safe HTML and Disabled Extensions

<details>
<summary>Click to expand details</summary>

Supports **bold** and ==highlight== inside collapsible panels.

</details>

<!-- HTML block comment: hidden in preview and visible in text edit mode. -->

- **Inline semantic tags**: Press <kbd>Ctrl</kbd>+<kbd>F</kbd> to search; H<sub>2</sub>O, 2<sup>10</sup>; <abbr title="GitHub Flavored Markdown">GFM</abbr>; <u>underline</u>.

<dl>
  <dt>CommonMark</dt>
  <dd>Core Markdown syntax specification.</dd>
  <dt>GFM</dt>
  <dd>Tables, strikethrough, task lists, and autolink extensions.</dd>
</dl>

<figure>
  <img src="https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg" alt="Figure caption sample" width="320" />
  <figcaption>Figure caption sample using figure and figcaption with explicit width.</figcaption>
</figure>

**Disabled extensions (kept literal)**: `#123`, `#todo`, `@name`, `:rocket:`.

---

## 5. Callouts

> [!NOTE]
> Standard callout supporting **bold**, ==highlight==, and [back to top](#nanofile-note-example).

> [!TIP] Custom Title
> Append text after `[!TIP]` to override the default title.

> [!WARNING]- Collapsed by Default
> Trailing `-` starts the callout collapsed; click the title to expand.

> [!SUCCESS]+ Expanded by Default
> Trailing `+` starts the callout expanded; click the title to collapse.

> [!QUESTION] Semantic Aliases
> Supports INFO / DANGER / EXAMPLE / QUOTE and related aliases.

---

## 6. Local Attachments, External Links, and External Platforms

### 6.1 Local Attachments

> Place files next to the note or reference them with relative or absolute paths to preview or open directly (syntax examples below).

- **Images & animations**: `![Sample image](sample-image.png)` · `![Animated GIF](./animation.gif)` · `![Parent folder image](../dir/pic.png)` · `![Vector icon](./icon.svg)`
- **Audio & video**: `![Sample audio](sample-audio.mp3)` · `<video src="./sample-video.mp4" controls></video>`
- **Embedded documents**: `![Reference PDF](reference.pdf)` · `![Interactive page](./page.html)`
- **Other local files**: `[Report](report.docx)` · `[Code](sample.ts)` · `[3D model](./model.glb)` · `[Canvas board](board.canvas)`
- **Spaces & file URI**: `[Note](<D:\My Notes\plan.md>)` · `<file:///D:/Notes/guide.md>`

### 6.2 External Links

> Reference remote files directly using the same syntax as local attachments.

**Image**:

![Remote JPG sample image](https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg)

**Audio**:

![Remote MP3 sample audio](https://cdn.pixabay.com/download/audio/2024/10/18/audio_883a8b2ed8.mp3)

**Video**:

![Remote MP4 sample video](https://cdn.pixabay.com/video/2017/07/16/10685-226624850_tiny.mp4)

**Embedded Documents (PDF / HTML / Markdown)**:

![Remote PDF sample document](https://samplelib.com/pdf/sample1.pdf)

![Remote HTML sample page](https://samplelib.com/html/sample-with-css.html)

![Remote Markdown sample note](https://pnb-website-bucket.s3.us-east-2.amazonaws.com/samples/documents/md/sample-markdown.md)

### 6.3 External Platforms

> Put a share link from the platforms below on its own line to display the native player or content card.

**Social Posts**

**X**:

https://x.com/jack/status/20

**Weibo**:

https://mapp.api.weibo.cn/fx/625ff9d91a1bb1cfa54d5ca2fbf8a431.html

**WeChat Official Account**:

https://mp.weixin.qq.com/s/56VjmZO7rm77LJjVJmi3rA

**Presentations**

**Speaker Deck**:

https://speakerdeck.com/oliverklee/test-driven-development-with-phpunit-1

**Audio Platforms**

**SoundCloud**:

https://soundcloud.com/forss/flickermood

**Spotify**:

https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT

**Video Platforms**

**YouTube**:

https://www.youtube.com/watch?v=aqz-KE-bpKQ

**Bilibili**:

https://www.bilibili.com/video/BV1azWa6uEdP

**Vimeo**:

https://vimeo.com/76979871

**TikTok**:

https://www.tiktok.com/@scout2015/video/6718335390845095173

**Loom**:

https://www.loom.com/share/da8972ef747040049f80cd80400c330f

> Additional platforms supported via official embed code include: Instagram, Facebook, Figma, and CodePen.

---

## 7. Formulas, Diagrams, Wikilinks, and Footnotes

Inline formulas like $E = mc^2$ blend naturally into text (ordinary currency values like $100 and $200 stay literal), and display formulas are centered:

$$
\int_0^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

```mermaid
flowchart LR
  A["Capture idea"] --> B["Organize structure"]
  B --> C["Build knowledge base"]
```

- **Wikilinks & cross-note links**: [[#5. Callouts|Jump to Callouts]] · [[markdown_example_zh_cn|Open Chinese example]] · [[markdown_example_zh_cn#2. 列表与任务清单|Jump to Chinese list section]]
- **Embed syntax**: `![[board.canvas]]` · `![[sample-image.png|240]]` (plain embeds render as file cards; `|width` sets image width)
- **Footnotes & references**: [CommonMark][cm-spec] · [GitHub Flavored Markdown][gfm-spec][^note-1]

[^note-1]: Footnote example: add source notes or additional context.

[cm-spec]: https://spec.commonmark.org/0.31.2/ "CommonMark Spec"
[gfm-spec]: https://github.github.com/gfm/ "GFM Spec"
