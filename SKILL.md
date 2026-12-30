---
name: nanofile-connector
description: Connect your AI assistant to NanoFile for high-performance local file search, file/folder operations, default app management, tag catalog, installed app management, and favorites.
---

# NanoFile Agent Connector & Skills (9 大核心能力全集)

> 💡 **【推荐调用建议 (Best Practices)】**：
>
> 1. **全盘极速检索**：NanoFile 提供高性能原生搜索服务，直接调用 `search_items` 即可毫秒级获取全盘文件与目录结果。
> 2. **标准调用方式**：
>    - **原生 MCP 环境**（强烈推荐，如 Cursor、Claude Desktop、Trae、Antigravity）：直接发起对应的 MCP 工具调用（如 `search_items`、`read_file_content` 等）。
>    - **原生 CLI 命令行环境**（推荐，全平台原生无依赖）：安装 NanoFile 后终端直接可用 `nf <command>`（如 `nf search "报告" --ext pdf`、`nf cat <path>`、`nf call <tool_name> '<json_arguments>'`）。
>    - **脚本透传环境**：可使用 `node scripts/nanofile_cli.mjs <tool_name> '<json_arguments>'` 执行对应能力（内部优先直调 `nf` 原生二进制）。

## 1. 9 大能力子技能结构

NanoFile MCP 包含 46 个标准工具，检索能力全盘收拢于 `search_items`，全面支持跨位置浏览、文件夹预览目录树（`get_folder_tree`）、全格式文档大纲与正文提取（`get_file_outline` / `read_document_content`）、归档压缩与冲突预检、云盘按需下载与文件库管理，以及 43 项属性统一/单字段独立调用（智能分类与隐私保险箱等受保护页面视图不接入 AI 接口）：

```
nanofile-connector/
├── skills/
│   ├── items/       # 1. 项目读写 (3 工具) - 全能检索 (支持类型/扩展名/体积/属性字段) 与跨端生命周期操作
│   ├── files/       # 2. 文件读写 (5 工具) - 文本读写、打开方式与应用启动
│   ├── folders/     # 3. 文件夹读写 (6 工具) - 全位置发现、全目录/虚拟视图遍历、递归创建、默认打开方式
│   ├── tags/        # 4. 标签读写 (6 工具) - 标签列表管理、重命名、删除、单项标签绑定
│   ├── metadata/    # 5. 属性读写 (4 工具) - 统一全量属性、独立单字段查询、媒体/3D/文档解析与属性修改
│   ├── apps/        # 6. 应用程序读写 (3 工具) - 系统应用枚举、安全启动、合规卸载
│   ├── favorites/   # 7. 收藏夹读写 (3 工具) - 快速访问与目录收藏管理
│   └── markdown/    # 规范说明 (无新增工具) - Markdown 笔记格式与扩展标准声明及笔记示例
```

|   #   | 能力域           | 专项子技能                                      | 核心工具清单                                                                                                                 | 工具数 |
| :---: | :--------------- | :---------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------- | :----: |
| **1** | **项目读写**     | [`skills/items`](skills/items/SKILL.md)         | `search_items`, `operate_item`, `batch_operate_items`                                                                        |   3    |
| **2** | **文件读写**     | [`skills/files`](skills/files/SKILL.md)         | `read_file_content`, `write_file_content`, `get_file_outline`, `open_file`, `get_file_default_app`, `set_file_default_app`   |   6    |
| **3** | **文件夹读写**   | [`skills/folders`](skills/folders/SKILL.md)     | `list_locations`, `list_folder_contents`, `get_folder_tree`, `create_folder`, `get_folder_default_app`, `set_folder_default_app`, `open_folder` |   7    |
| **4** | **标签读写**     | [`skills/tags`](skills/tags/SKILL.md)           | `list_all_tags`, `delete_tag`, `rename_tag`, `get_item_tags`, `set_item_tags`, `remove_item_tags`          |   6    |
| **5** | **属性读写**     | [`skills/metadata`](skills/metadata/SKILL.md)   | `get_item_metadata`, `get_item_property`, `get_media_metadata`, `set_item_properties`                      |   4    |
| **6** | **应用程序读写** | [`skills/apps`](skills/apps/SKILL.md)           | `search_apps`, `launch_app`, `uninstall_app`                                                               |   3    |
| **7** | **收藏夹读写**   | [`skills/favorites`](skills/favorites/SKILL.md) | `get_favorites`, `add_favorite`, `remove_favorite`                                                         |   3    |

> 📝 **附加规范技能**：[`skills/markdown`](skills/markdown/SKILL.md) 声明 NanoFile 支持的 Markdown 笔记语法与扩展格式标准，并附中英文笔记示例 [`markdown_example_en.md`](skills/markdown/markdown_example_en.md) / [`markdown_example_zh_cn.md`](skills/markdown/markdown_example_zh_cn.md)（不新增工具）。

---

## 2. 准备工作与安装引导

使用本技能前，请先在 Windows 系统中安装 NanoFile：

- 🛒 **微软应用商店直达链接**：[https://apps.microsoft.com/detail/9pgwd50gwcjw](https://apps.microsoft.com/detail/9pgwd50gwcjw)
- 🚀 **一键唤起应用商店安装**：`ms-windows-store://pdp/?ProductId=9PGWD50GWCJW`

> **提示**：从微软应用商店安装 NanoFile 后，Windows 会自动注册全局执行别名 `nanofile.exe`，无需配置复杂的绝对路径，开箱即用。

---

## 3. 客户端 MCP 配置 (仅需 5 行 JSON)

在您的 AI 客户端（如 Claude Desktop 的 `claude_desktop_config.json`，或 Cursor 的 `mcpServers` 设置）中加入如下配置：

```json
{
  "mcpServers": {
    "nanofile": {
      "command": "nanofile.exe",
      "args": ["--mcp"]
    }
  }
}
```

---

## 4. 原生命令行 CLI 使用 (nf)

NanoFile 提供全原生命令行工具 `nf`（等价别名 `nanofile-cli`），随本技能库 `cli/` 目录独立分发，开箱即用（需本机已安装 NanoFile 桌面客户端）：

```bash
# 极速全盘搜索
nf search "quarterly_report" --ext pdf --limit 10

# 发现全部可用驱动器与虚拟位置入口
nf locations --json

# 查看目录或虚拟视图内容（支持 thispc://、desktop://、ftp://、压缩包、recycle:// 等）
nf ls "D:\Projects" --limit 20
nf ls "desktop://" --json

# 读取文件内容
nf cat "D:\Projects\config.json"

# 获取文件/媒体元数据
nf meta "D:\Projects\video.mp4" --media --json

# 标签与收藏夹管理
nf tag list
nf fav list

# 原生 MCP 通用直通调度（供脚本与 AI Agent 单次调用任意 MCP 工具）
nf call search_items '{"query":"contract","limit":5}' --json
nf call get_favorites '{}' --json
nf tools --json
```

---

## 5. 全量工具速查 (32 个 Tools)

### 1. 项目读写 (`skills/items`)

- `search_items`：**全能检索**。全局、常用或指定目录（含物理、远程、便携设备、压缩包与虚拟视图）检索文件/文件夹；支持 `item_type`（all/file/folder）、`extensions` 扩展名后缀过滤，以及通过 `search_target: "content"` 对纯文本、代码、Office 与 PDF 进行全文内容搜索并返回高亮摘要片段与行号。
- `operate_item`：跨本地、网络共享、远程 VFS、压缩包、便携设备与回收站执行移动、复制、重命名、移入回收站（`recycle`）、还原（`restore`）或受控删除（`delete`）。
- `batch_operate_items`：批量执行移动、复制、移入回收站、还原或受控删除。

### 2. 文件读写 (`skills/files`)

- `read_file_content`：读取 UTF-8 文本内容（默认全量读取，支持可选字符限制，覆盖本地、压缩包内部、远程 VFS 与便携设备文件）。
- `write_file_content`：创建或覆盖写入文本文件（支持本地、快捷别名与远程 VFS 上传）。
- `open_file`：使用默认程序或指定应用打开本地、远程、压缩包内或便携设备文件。
- `get_file_default_app`：读取扩展名或文件的默认打开程序。
- `set_file_default_app`：设置扩展名的默认打开程序。
- `get_file_outline`：抽取文件预览目录与关联扩展字段（PDF 书签、Word 标题、PPT 大纲、电子书章节、源码结构，以及 Markdown 笔记与代码文件的 `relations` 本地关联、`backlinks` 跨笔记与代码均衡反向关联、`external_links` 外部链接，笔记另含 `frontmatter` 与 `footnotes`；支持 `sections` 单字段查询与 `backlink_dirs` 扫描范围）。

### 3. 文件夹读写 (`skills/folders`)

- `list_locations`：一次发现本机所有驱动器、快捷访问目录、云盘、网络共享、远程服务器、WSL 发行版、便携设备、Windows 文件库与虚拟视图入口。
- `list_folder_contents`：列出任意本地、UNC/WSL、远程协议、便携设备、压缩包、文件库或虚拟视图目录的子项目。
- `create_folder`：递归创建本地、UNC/WSL、快捷别名与远程协议目录。
- `get_folder_default_app`：读取文件夹当前的默认打开方式。
- `set_folder_default_app`：设置文件夹默认打开方式（nanofile / explorer / terminal / 自定义应用）。
- `open_folder`：使用默认打开方式或指定工具打开任意物理或虚拟目录。
- `get_folder_tree`：生成本地、云盘、UNC/WSL、远程存储或压缩包预览目录树（结构化节点与 Unicode 盒线树，支持深度、纯目录与去噪控制）。

### 4. 标签读写 (`skills/tags`)

- `list_all_tags`：获取当前系统中所有标签列表及其关联的项目总数。
- `delete_tag`：从标签列表中彻底删除标签并自动解绑。
- `rename_tag`：重命名标签并自动同步所有关联项目。
- `get_item_tags`：获取指定项目的关联标签。
- `set_item_tags`：为指定项目设置或追加标签。
- `remove_item_tags`：移除指定项目的标签。

### 5. 属性读写 (`skills/metadata`)

- `get_item_metadata`：统一属性接口，默认返回全部适用属性（支持 `fields` 按需筛选单字段/分组与 `include_dir_stats` 控制目录递归）。
- `get_item_property`：独立单字段属性接口，按精确字段名直接获取任意单个属性（覆盖访问时间、隐藏/系统标志、标签、云盘状态与占用、快捷方式、默认打开方式 `open_with`、媒体、3D 几何、Frontmatter、`relations`、`backlinks`、`external_links`、`footnotes` 等 48 项字段）。
- `get_media_metadata`：提取媒体、办公文档、文本度量、3D 模型几何与文档 Frontmatter 扩展属性（支持 `fields` 筛选）。
- `set_item_properties`：修改可写属性（`is_readonly`、`is_hidden`、`tags`、`shortcut_target`）。

### 6. 应用程序读写 (`skills/apps`)

- `search_apps`：检索系统已安装的桌面应用程序。
- `launch_app`：启动指定应用（支持附带参数）。
- `uninstall_app`：合规唤起系统应用卸载页。

### 7. 收藏夹读写 (`skills/favorites`)

- `get_favorites`：获取快速访问与收藏夹列表。
- `add_favorite`：添加目录到收藏夹（支持设置别名）。
- `remove_favorite`：从收藏夹中移除目录。

---

## 6. 安全与保密准则

1. **系统目录绝对保护**：系统核心关键目录（如 `C:\Windows`、`C:\Boot`、`C:\Recovery`、用户自启动目录等）实施底层硬拦截，禁止任何写操作，杜绝系统崩溃与持久化风险。
2. **敏感权限目录二次确认**：对于需要管理员或特殊权限的受保护目录（如涉及敏感系统资产、受限共享或 UAC 提升区），在执行写操作或权限变更前，遵循与 GUI 相同的人机交互原则，必须由用户显式二次确认后方可继续。
3. **防意外损毁**：普通业务删除统一移入 Windows 回收站（可撤销还原），绝不直接物理覆写或硬删除。
