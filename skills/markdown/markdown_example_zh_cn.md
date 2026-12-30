---
title: "NanoFile 笔记示例"
tags: [NanoFile, Markdown, 笔记]
updated: 2026-12-30
# YAML 注释行不会干扰大纲抽取
---

# NanoFile 笔记示例

%% 块级隐藏注释：仅在文本编辑视图中可见，预览时自动隐藏。 %%

> 简洁、直观、覆盖全部常用与扩展语法的本地笔记示例。

- 快速跳转：[基础排版](#1-基础排版) · [列表与任务](#2-列表与任务清单) · [表格](#3-表格示例) · [提示框](#5-提示框) · [媒体与平台](#6-本地附件外部链接与外部平台) · [公式与双链](#7-公式图表双链与脚注)
- 同目录互链：[English Example](markdown_example_en.md) · [跳转到英文版列表节](markdown_example_en.md#2-lists-and-task-lists) · [[markdown_example_en|双链打开英文示例]]

---

## 自动目录

[TOC]

---

## 1. 基础排版

Setext 一级标题
===============

Setext 二级标题
---------------

### 三级标题
#### 四级标题
##### 五级标题
###### 六级标题

- **段落与硬换行**：普通换行直接断行，空一行分立新段落；也可在行尾加两个空格  
  或反斜杠 `\`\
  或使用 `<br>` 标签强制换行。
- **强调与行内代码**：支持 **加粗**、__双下划线加粗__、*强调*（支持标准斜体语法，预览遵循无斜体阅读规范）、***复合强调***、==高亮==、~~删除线~~、普通 `inline code` 与 ``内嵌 `反引号` 示例``；行内注释 %%仅编辑可见%% 会自动隐藏。
- **转义与字符实体**：\*\*原样星号\*\*、\[方括号\]、\| 竖线；实体 &copy; &reg; &mdash; &rarr; &#10003;。
- **链接与自动链接**：带标题链接 [CommonMark](https://spec.commonmark.org/0.31.2/ "CommonMark 规范")、引用式链接 [GFM][gfm-spec]、裸 URL https://spec.commonmark.org/0.31.2/、尖括号链接 <https://github.github.com/gfm/> 与邮箱 <mailto:hello@example.com>。

> 第一层引用，支持 **加粗** 与 ==高亮==。
>
> > 第二层嵌套引用：
> > - 可混排列表与 `行内代码`
> >
> > > 第三层深度引用。

```typescript
export function greet(name: string): string {
  return `Hello, ${name}!`;
}
```

```json
{ "note": "example", "supported": true }
```

    缩进 4 空格代码块：此处 **不会** 解析加粗，%%百分号原样保留%%。

---

## 2. 列表与任务清单

1. 一级有序项
   - 二级无序项 A
     1. 三级有序项
        * 四级无序叶节点
     2. 三级有序项（含多段落宽松模式）

        第二段正文与嵌套代码块：

        ```json
        { "levels": 4 }
        ```

   - 二级无序项 B

5. 自定义起始编号 5
6. 延续编号 6

- [x] 已完成任务
  - [x] 二级已完成项
    - [ ] 三级待办项
    - [x] 三级已完成项
  - [ ] 二级待办项
    1. 任务下的有序子项

---

## 3. 表格示例

| 模块 | 左对齐说明 | 居中状态 | 右对齐序号 |
|:---|:---|:---:|---:|
| 基础排版 | 标题、段落、引用、代码与高亮 | ==已支持== | 1 |
| 列表与任务 | 多级混排、起始编号与勾选框 | **已支持** | 2 |
| 扩展语法 | 提示框、公式、图表与脚注 | ~~旧写法~~ 已更新 | 3 |

| 序号 | 类别 | 示例内容 | 预览方式 | 状态 | 备注 |
|:---:|:---|:---|:---|:---:|:---|
| 01 | 笔记 | `.md` / `.markdown` | 预览 / 文本 | 支持 | 支持自动目录与双链 |
| 02 | 笔记本 | `.ipynb` | 预览 / 代码 | 支持 | 保留单元格结构 |
| 03 | 白板 | `.canvas` | 预览 / 代码 | 支持 | 支持连线节点画布 |

---

## 4. 安全 HTML 与禁用扩展对照

<details>
<summary>点击展开折叠详情</summary>

折叠内容内同样支持 **加粗** 与 ==高亮==。

</details>

<!-- HTML 块级注释：预览时自动隐藏，文本编辑视图可见。 -->

- **行内语义标签**：按 <kbd>Ctrl</kbd>+<kbd>F</kbd> 搜索；H<sub>2</sub>O、2<sup>10</sup>；<abbr title="GitHub Flavored Markdown">GFM</abbr>；<u>下划线</u>。

<dl>
  <dt>CommonMark</dt>
  <dd>通用 Markdown 基础语法规范。</dd>
  <dt>GFM</dt>
  <dd>表格、删除线、任务列表与自动链接扩展。</dd>
</dl>

<figure>
  <img src="https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg" alt="图注示例" width="320" />
  <figcaption>图注示例：使用 figure 与 figcaption 展示图片说明与宽度控制。</figcaption>
</figure>

**刻意保持原样的禁用扩展**：`#123`、`#todo`、`@name`、`:rocket:`。

---

## 5. 提示框

> [!NOTE]
> 常规提示框，支持**加粗**、==高亮== 与 [跳回顶部](#nanofile-笔记示例)。

> [!TIP] 自定义标题
> 在 `[!TIP]` 后追加文本即可覆盖默认标题。

> [!WARNING]- 默认收起
> 标记末尾 `-` 表示默认折叠，点击标题展开。

> [!SUCCESS]+ 默认展开
> 标记末尾 `+` 表示默认展开，点击标题收起。

> [!QUESTION] 语义别名
> 兼容 INFO / DANGER / EXAMPLE / QUOTE 等常见类型。

---

## 6. 本地附件、外部链接与外部平台

### 6.1 本地附件内容

> 将对应文件放在笔记同目录或使用相对/绝对路径，即可直接预览或点击打开（以下为写法示例）。

- **图片与动图**：`![示例图片](示例图片.png)` · `![动态图片](./动态图片.gif)` · `![跨目录图片](../dir/pic.png)` · `![矢量图标](./矢量图标.svg)`
- **音频与视频**：`![示例音频](示例音频.mp3)` · `<video src="./示例视频.mp4" controls></video>`
- **文档内嵌**：`![参考文档](参考文档.pdf)` · `![互动页面](./互动页面.html)`
- **其他本地文件**：`[报告](项目报告.docx)` · `[代码](示例.ts)` · `[三维模型](./模型.glb)` · `[白板](知识白板.canvas)`
- **含空格与文件 URI**：`[笔记](<D:\My Notes\plan.md>)` · `<file:///D:/Notes/guide.md>`

### 6.2 外部链接内容

> 直接引用远程文件地址，与本地附件写法保持一致。

**图片**：

![远程 JPG 示例图片](https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg)

**音频**：

![远程 MP3 示例音频](https://cdn.pixabay.com/download/audio/2024/10/18/audio_883a8b2ed8.mp3)

**视频**：

![远程 MP4 示例视频](https://cdn.pixabay.com/video/2017/07/16/10685-226624850_tiny.mp4)

**文档内嵌（PDF / HTML / Markdown）**：

![远程 PDF 示例文档](https://samplelib.com/pdf/sample1.pdf)

![远程 HTML 示例页面](https://samplelib.com/html/sample-with-css.html)

![远程 Markdown 示例笔记](https://pnb-website-bucket.s3.us-east-2.amazonaws.com/samples/documents/md/sample-markdown.md)

### 6.3 外部平台

> 将以下平台的分享链接单独成行，即可呈现对应原生播放器或内容卡片。

**社交动态**

**X**：

https://x.com/jack/status/20

**微博**：

https://mapp.api.weibo.cn/fx/625ff9d91a1bb1cfa54d5ca2fbf8a431.html

**微信公众号**：

https://mp.weixin.qq.com/s/56VjmZO7rm77LJjVJmi3rA

**演示文稿**

**Speaker Deck**：

https://speakerdeck.com/oliverklee/test-driven-development-with-phpunit-1

**音乐平台**

**SoundCloud**：

https://soundcloud.com/forss/flickermood

**Spotify**：

https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT

**视频平台**

**YouTube**：

https://www.youtube.com/watch?v=aqz-KE-bpKQ

**Bilibili**：

https://www.bilibili.com/video/BV1azWa6uEdP

**Vimeo**：

https://vimeo.com/76979871

**TikTok**：

https://www.tiktok.com/@scout2015/video/6718335390845095173

**Loom**：

https://www.loom.com/share/da8972ef747040049f80cd80400c330f

> 其他支持官方嵌入代码的平台还包括：Instagram、Facebook、Figma、CodePen。

---

## 7. 公式、图表、双链与脚注

行内公式 $E = mc^2$ 可直接融入正文（普通货币文本如 $100 and $200 会自动保持原样），块级公式居中排版：

$$
\int_0^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

```mermaid
flowchart LR
  A["记录想法"] --> B["整理结构"]
  B --> C["形成知识库"]
```

- **双链与跨笔记引用**：[[#5. 提示框|跳至提示框]] · [[markdown_example_en|打开英文示例]] · [[markdown_example_en#2. Lists and Task Lists|跳至英文版列表节]]
- **资源嵌入写法**：`![[知识白板.canvas]]` · `![[示例图片.png|240]]`（无参数为文件卡片，`|宽度` 可指定图片宽度）
- **脚注与规范参考**：[CommonMark][cm-spec] · [GitHub Flavored Markdown][gfm-spec][^note-1]

[^note-1]: 脚注示例：用于补充来源说明或备注信息。

[cm-spec]: https://spec.commonmark.org/0.31.2/ "CommonMark 规范"
[gfm-spec]: https://github.github.com/gfm/ "GFM 规范"
