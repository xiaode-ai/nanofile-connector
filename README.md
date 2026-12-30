# ⚡ NanoFile MCP Server, Agent Skills & Plugins

[![MCP Compatible](https://img.shields.io/badge/MCP-Compatible-blue.svg)](https://modelcontextprotocol.io/)
[![Agent Plugins](https://img.shields.io/badge/Plugins-Cursor%20%7C%20Dify%20%7C%20LangChain-orange.svg)](plugins/)
[![Native CLI](https://img.shields.io/badge/CLI-nf%20%7C%20nanofile--cli-purple.svg)](cli/)
[![Microsoft Store](https://img.shields.io/badge/Microsoft_Store-NanoFile-0078D7.svg?logo=windows)](https://apps.microsoft.com/detail/9pgwd50gwcjw)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Windows_10%2F11-blue.svg)](https://apps.microsoft.com/detail/9pgwd50gwcjw)

> 🚀 **Official Open Source Repository**: Standard Model Context Protocol (MCP) Server, Modular Agent Skills, Native CLI & Ecosystem Plugins for [NanoFile Desktop](https://apps.microsoft.com/detail/9pgwd50gwcjw).

[English](#-english) | [中文](#-中文)

---

## 🌐 English

**NanoFile MCP & Skills** provides the official open-source [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server declarations, modular agent skills, native CLI tools, and ecosystem plugins for the [NanoFile Desktop](https://apps.microsoft.com/detail/9pgwd50gwcjw) app.

### 🌟 Four-Tier Architecture

1. **Plugin Ecosystem (`plugins/`)**: Ready-to-use plugins for Cursor rules, Dify toolsets, Doubao/Coze OpenAPI specifications, Trae, and LangChain toolkits.
2. **Machine Protocol (`mcp/`)**: Full JSON Schema (`schema.json`) with 32 standard tools for automatic indexing by MCP Registries.
3. **Native CLI (`cli/`)**: Standalone native Windows CLI binary ([`cli/nf.exe`](cli/nf.exe) / [`cli/nanofile-cli.exe`](cli/nanofile-cli.exe), ~330 KB) for terminal and sub-process execution without interpreter/runtime dependencies (the NanoFile desktop app is still required at runtime).
4. **Cognitive Skills (`skills/`)**: Natural language guidelines to help LLMs select optimal search modes and safe filesystem actions.

### 📥 1. Installation

Install NanoFile from the Microsoft Store:

- 🛒 **Web**: [Microsoft Store Web Page](https://apps.microsoft.com/detail/9pgwd50gwcjw)
- ⚡ **Protocol**: `ms-windows-store://pdp/?ProductId=9PGWD50GWCJW`

> The Store package registers a single execution alias, `NanoFile.exe` (case-insensitive), in `%LOCALAPPDATA%\Microsoft\WindowsApps`, so MCP configs can use `nanofile.exe`. The `nf.exe` CLI is **not** included in the Store package and is **not** auto-registered; install it with the one-line command below (see section 3).

> **Next step (optional)**: to use `nf` in any terminal, run once in PowerShell after installing the desktop app:
>
> ```powershell
> irm https://raw.githubusercontent.com/xiaode-ai/nanofile-connector/main/scripts/install.ps1 | iex
> ```

### ⚙️ 2. MCP Configuration (ServerConfig)

Local STDIO service. No public endpoint required — it relies only on the execution alias `NanoFile.exe` (case-insensitive, written as `nanofile.exe` below) registered by the Microsoft Store installation.

**ServerConfig**

```json
{
  "mcpServers": {
    "nanofile": {
      "type": "stdio",
      "command": "nanofile.exe",
      "args": ["--mcp"]
    }
  }
}
```

### ⚡ 3. Native CLI Usage (`nf`)

A precompiled single-binary native tool [`nf.exe`](cli/nf.exe) is included under [`cli/`](cli/). It is distributed separately from the Store package and needs the NanoFile desktop app at runtime.

**One-line install (recommended)** — run in PowerShell after installing the desktop app. It downloads `nf.exe` and `nanofile-cli.exe` into `%LOCALAPPDATA%\Programs\NanoFile\bin` and adds that directory to User PATH:

```powershell
irm https://raw.githubusercontent.com/xiaode-ai/nanofile-connector/main/scripts/install.ps1 | iex
```

Open a new terminal and verify with `nf version`; `(Get-Command nf).Source` should point to the new bin directory. Re-run the same command to upgrade. The bin directory is prepended to User PATH so the fresh binary wins over any stale `nf.exe` already on PATH. The installer runs only when you invoke it: no background task, no admin rights. Alternatively, copy both binaries from `cli/` into `%LOCALAPPDATA%\Microsoft\WindowsApps\` (already on PATH) manually. The bare `nf` commands below assume either install route is complete; otherwise run `.\nf.exe` from `cli/`.

```bash
# Instant whole-disk search
nf search "quarterly_report" --ext pdf --limit 10

# Full-text content search across text, code, Office, and PDF documents
nf search "quarterly budget" --content --path "D:\Docs" --limit 10

# Read file contents
nf cat "D:\Projects\config.json"

# List directory contents
nf ls "D:\Projects" --limit 20

# Safe recycle bin delete
nf trash "D:\temp.log"

# Direct MCP tool dispatcher
nf call search_items '{"query":"contract","limit":5}' --json
```

For full CLI documentation, see [`cli/README.md`](cli/README.md).

---

## 🇨🇳 中文

本项目是 **NanoFile** 官方开源的 **四位一体 AI Agent 连接器与扩展仓库 (NanoFile Connector)**：

1. **Agent 插件生态 (Plugins & Extensions)**：面向主流 IDE、低代码平台、开放生态的开箱即用插件（Dify、Coze/豆包、Claude、Codex、Cursor、Trae、LangChain 等）；
2. **MCP 服务协议 (Model Context Protocol)**：面向标准 AI 客户端的标准机器通讯协议规范与全量 32 工具 JSON Schema；
3. **原生命令行交互层 (Native CLI - `nf`)**：预编译全原生单文件命令行工具（约 330 KB），为终端与子进程提供即时极速调度；
4. **AI 技能指南 (Agent Skills)**：面向大模型自然语言决策、高情商执行的 7 大核心领域操作指南。

通过将 **开放协议** 与 **微软商店官方桌面端** 结合，外部 AI 宿主无需配置复杂运行环境，只需 5 行 JSON 配置即可直接安全调度本地文件管理器能力。

### 📁 仓库四层架构体系 (Four-Tier Architecture)

```text
nanofile-connector/
├── plugins/                  # 🧩 1. 插件生态层 (Agent Plugins & Toolkits)
│   ├── manifest.json         # 统一插件清单定义 (Plugin Manifest)
│   ├── cursor/.cursorrules   # Cursor / Windsurf / Copilot 专用 Agent 规则插件
│   ├── doubao/               # 字节跳动豆包 (Doubao) / 扣子 (Coze) 插件规范与 OpenAPI
│   │   ├── manifest.json     # 豆包/扣子插件元数据清单
│   │   └── openapi.json      # OpenAPI 3.0 工具接口规范
│   ├── dify/provider/nanofile.yaml # Dify / FastGPT 低代码平台自定义工具提供商声明
│   ├── trae/                 # 字节跳动 Trae 智能 IDE 规则插件
│   └── langchain/toolkit.json # LangChain / LlamaIndex / CrewAI 工具包集成声明
├── mcp/                      # 🤖 2. 机器协议层 (MCP Server Protocol Specification)
│   ├── schema.json           # 32 个工具的标准 JSON Schema（供各大 MCP Registry / 插件市场自动索引）
│   └── config.example.json   # Claude Desktop / Cursor / Cline / Windsurf 接入范例
├── cli/                      # ⚡ 3. 命令行交互层 (Native CLI Specification & Tools)
│   ├── nf.exe                # 预编译轻量原生 CLI 工具 (约 330 KB)
│   ├── nanofile-cli.exe      # 等价官方完整别名工具
│   ├── README.md             # 原生 CLI (nf) 完整使用指南与 Agent 调度指引
│   └── commands.json         # 结构化命令清单与 JSON Schema 规范定义
├── skills/                   # 🧠 4. 智能认知层 (Modular Agent Skills Instructions)
│   ├── items/SKILL.md        # 1. 项目读写 (全能检索、移动/复制/重命名/回收站还原与删除、传输冲突预检)
│   ├── files/SKILL.md        # 2. 文件读写 (多编码文本、文档正文、大纲目录、字幕歌词、缩略图、打开与默认程序)
│   ├── folders/SKILL.md      # 3. 文件夹读写 (全位置发现、目录遍历、预览目录树、创建、打开与默认程序)
│   ├── archives/SKILL.md     # 4. 归档读写 (ZIP 打包、多格式批量解压、ZIP 追加条目)
│   ├── cloud/SKILL.md        # 5. 云盘与文件库 (按需下载、固定/释空、容量统计、Windows 文件库成员管理)
│   ├── tags/SKILL.md         # 6. 标签读写 (列表、查询、覆盖设置、部分移除、重命名与彻底删除)
│   ├── metadata/SKILL.md     # 7. 属性读写 (48 项属性全量/按字段读取，含打开方式、关联/反链/外链、音视频文档 3D 详情)
│   ├── apps/SKILL.md         # 8. 应用与系统模板 (应用搜索、启动、卸载、候选关联应用与新建文档模板)
│   ├── favorites/SKILL.md    # 9. 收藏夹读写 (快速访问书签获取、添加、移除)
│   └── markdown/             # 📝 笔记标准声明 (非工具域，无新增 MCP Tool)
│       ├── SKILL.md          # 支持的 Markdown 语法与扩展格式标准说明
│       ├── markdown_example_en.md    # 英文笔记示例
│       └── markdown_example_zh_cn.md # 中文笔记示例
├── .claude-plugin/           # 📦 Claude Code 官方插件与市场规范
├── .codex-plugin/            # 📦 OpenAI Codex 插件清单
├── .agents/                  # 📦 通用 Agent 插件市场定义
├── scripts/install.ps1       # 🧰 一行命令安装 CLI (下载并写入用户级 PATH)
├── SKILL.md                  # 全局 Master 技能总览 (可供外部 AI 宿主一键整体挂载)
├── README.md                 # 官方导航与接入说明
├── package.json              # 项目包清单与版本自增脚本命令
└── LICENSE                   # MIT 开源许可证
```

---

### 🧩 各 Agent 平台真实插件标准支持 (Plugins)

本仓库为业界主流的 Agent 体系提供了**100% 官方规范原生对齐**的插件标准：

| Agent 生态 / 平台                        | 官方插件规范标准                    | 对应开源文件                                                           | 使用方法                                                                          |
| :--------------------------------------- | :---------------------------------- | :--------------------------------------------------------------------- | :-------------------------------------------------------------------------------- |
| **Smithery.ai / MCP Registry**           | 官方 MCP 服务包清单标准             | [`smithery.yaml`](smithery.yaml)                                       | 平台自动收录，开发者可通过 `npx -y @smithery/cli install nanofile` 一键注册       |
| **OpenAI Codex 官方插件市场**            | 官方 Marketplace 目录规范           | [`.agents/plugins/marketplace.json`](.agents/plugins/marketplace.json) | 通过 `codex plugin marketplace add xiaode-ai/nanofile-connector` 一键发现与安装   |
| **Claude Code 官方插件市场**             | 官方 Claude Plugin 规范             | [`.claude-plugin/plugin.json`](.claude-plugin/plugin.json)             | Claude Code 官方插件市场一键安装与装载                                             |
| **Dify 1.0 官方插件体系**                | 独立 Plugin + Provider + Tools 规范 | [`plugins/dify/manifest.yaml`](plugins/dify/manifest.yaml)             | Dify 官方插件目录标准，支持在 Dify 平台一键打包与安装自定义工具插件               |
| **字节跳动 豆包 / 扣子 (Doubao & Coze)** | 豆包智能体 / OpenAPI 3.0 插件规范   | [`plugins/doubao/openapi.json`](plugins/doubao/openapi.json)           | 扣子平台一键导入 OpenAPI 规范创建插件，直接发布到豆包 AI 个人助手与电脑端         |
| **字节跳动 Trae**                        | 原生 MCP 规则与配置                 | [`plugins/trae/mcp.json`](plugins/trae/mcp.json)                       | Trae IDE 设置中导入配置，即刻具备本地文件系统极速搜索能力                         |
| **Cursor / Windsurf / Copilot**          | IDE 提示词规则与 Agent 上下文规约   | [`plugins/cursor/.cursorrules`](plugins/cursor/.cursorrules)           | 直接将 `.cursorrules` 复制到项目根目录下，代码 Agent 即刻具备调用 NanoFile 的感知 |
| **Claude / Antigravity Plugins**         | 官方 Agent Plugin 标准清单          | [`plugin.json`](plugin.json)                                           | 声明工具列表、技能路径与 MCP 服务关联，宿主自动装载                               |
| **LangChain / LlamaIndex / CrewAI**      | Agent Toolkit 架构清单              | [`plugins/langchain/toolkit.json`](plugins/langchain/toolkit.json)     | Python/TS 开发者依据参数快速实例化 `NanoFileToolkit`                              |
| **通用 MCP 客户端 / Registry** | 官方 JSON Schema 协议定义 | [`mcp/schema.json`](mcp/schema.json) | 各大 AI 框架与客户端一键导入 46 个标准工具参数定义与校验规则 |

---

### 🛠️ 9 大核心能力速查 (46 个标准 MCP Tools)

|   #   | 能力分类 | 专项子技能 | 核心职能与代表工具 | 工具数 |
| :---: | :------- | :--------- | :----------------- | :----: |
| **1** | **项目读写** | [`skills/items`](skills/items/SKILL.md) | `search_items` / `operate_item` / `batch_operate_items` / `check_transfer_conflicts` | 4 |
| **2** | **文件读写** | [`skills/files`](skills/files/SKILL.md) | `read_file_content` / `read_document_content` / `get_file_outline` / `get_media_subtitles` / `get_file_thumbnail` 等 | 9 |
| **3** | **文件夹读写** | [`skills/folders`](skills/folders/SKILL.md) | `list_locations` / `list_folder_contents` / `get_folder_tree` / `create_folder` 等 | 7 |
| **4** | **归档读写** | [`skills/archives`](skills/archives/SKILL.md) | `compress_items` / `extract_archives` / `add_to_archive` | 3 |
| **5** | **云盘与文件库** | [`skills/cloud`](skills/cloud/SKILL.md) | `download_cloud_file` / `set_cloud_pin_state` / `get_cloud_stats` / `add_library_folder` / `remove_library_folder` | 5 |
| **6** | **标签读写** | [`skills/tags`](skills/tags/SKILL.md) | `list_all_tags` / `get_item_tags` / `set_item_tags` / `remove_item_tags` / `rename_tag` / `delete_tag` | 6 |
| **7** | **属性读写** | [`skills/metadata`](skills/metadata/SKILL.md) | `get_item_metadata` / `get_item_property` / `get_media_metadata` / `set_item_properties` | 4 |
| **8** | **应用与模板** | [`skills/apps`](skills/apps/SKILL.md) | `search_apps` / `launch_app` / `uninstall_app` / `get_associated_apps` / `get_shell_new_templates` | 5 |
| **9** | **收藏夹读写** | [`skills/favorites`](skills/favorites/SKILL.md) | `get_favorites` / `add_favorite` / `remove_favorite` | 3 |

> 📝 **附加规范技能**：[`skills/markdown`](skills/markdown/SKILL.md)（附中英文笔记示例 [`markdown_example_en.md`](skills/markdown/markdown_example_en.md) / [`markdown_example_zh_cn.md`](skills/markdown/markdown_example_zh_cn.md)）声明 NanoFile 支持的 Markdown 语法与扩展格式标准，不新增工具数量。

---

### 📥 1. 安装 NanoFile 桌面应用 (底层原生驱动)

所有 MCP 工具调用与原生 CLI 均由底层的 NanoFile 原生引擎驱动；MCP 服务与 CLI 二进制为原生交付，无需 Node.js、Python 等运行时：

- 🛒 **微软应用商店直达 Web 链接**：[Microsoft Store 商店详情页](https://apps.microsoft.com/detail/9pgwd50gwcjw)
- ⚡ **Windows 一键唤起安装协议**：`ms-windows-store://pdp/?ProductId=9PGWD50GWCJW`

> **免配环境说明**：MCP 服务与 `nf.exe` 均为原生二进制，无需 Node.js、Python 等运行时（`SKILL.md` 中可选的脚本透传路径除外）。安装商店应用后，Windows **仅自动注册一个执行别名** `NanoFile.exe`（大小写不敏感，位于 `%LOCALAPPDATA%\Microsoft\WindowsApps`），因此 MCP 配置可直接写作 `nanofile.exe`。`nf.exe` **不在商店安装包内，也不会被自动注册**：它随本仓库 `cli/` 目录单独分发，需手动复制到 PATH 目录后才能在任意终端全局调用，详见下文第 3 节与 [CLI 指南](cli/README.md)。

> **下一步（可选）**：如需在任意终端使用 `nf` 命令行工具，安装桌面端后只需在 PowerShell 中执行一行命令（详见第 3 节）：
>
> ```powershell
> irm https://raw.githubusercontent.com/xiaode-ai/nanofile-connector/main/scripts/install.ps1 | iex
> ```

---

### ⚙️ 2. MCP 服务配置 (ServerConfig)

本地 STDIO 类型服务，无需任何公网地址，仅依赖微软商店安装后自动注册的执行别名 `NanoFile.exe`（大小写不敏感，配置中写作 `nanofile.exe`）。

**ServerConfig**

```json
{
  "mcpServers": {
    "nanofile": {
      "type": "stdio",
      "command": "nanofile.exe",
      "args": ["--mcp"]
    }
  }
}
```

**环境变量 (Environment Variables)**

无需环境变量，留空即可。

详细的各类客户端模板参见 [`mcp/config.example.json`](mcp/config.example.json)。

---

### ⚡ 3. 原生命令行工具 (Native CLI - `nf` / `nanofile-cli`)

本仓库 [`cli/`](cli/) 目录下随附了预编译的单文件原生机器码程序 [`nf.exe`](cli/nf.exe) 与官方别名 [`nanofile-cli.exe`](cli/nanofile-cli.exe)（单文件约 330 KB，无解释器依赖，但运行时需要本机已安装 NanoFile 桌面客户端）。

#### 一行命令安装（推荐）

`nf.exe` 不随商店安装包分发。安装桌面端后，在 **PowerShell** 中执行一条命令，即可下载二进制、落地到 `%LOCALAPPDATA%\Programs\NanoFile\bin` 并自动写入用户级 PATH：

```powershell
irm https://raw.githubusercontent.com/xiaode-ai/nanofile-connector/main/scripts/install.ps1 | iex
```

脚本同时生成 `nf` 与 `nanofile-cli` 两个命令，校验下载内容后调用 `nf version` 自检。**新开一个终端窗口**后运行 `nf version` 验证；日后升级只需重复执行同一条命令。脚本仅在您主动执行时运行，不注册后台任务、不需要管理员权限。

> ⚠️ 安装目录会被置于用户级 PATH 首位，可用 `(Get-Command nf).Source` 确认指向 `%LOCALAPPDATA%\Programs\NanoFile\bin\nf.exe`。若新终端提示命令不存在，检查用户级 PATH 或重跑上述命令；安装前已打开的窗口不会自动刷新 PATH。

#### 手动安装（备选）

不便于执行远程脚本时，可在 `cli/` 目录下手动复制到已在 PATH 中的目录：

```powershell
Copy-Item .\nf.exe "$env:LOCALAPPDATA\Microsoft\WindowsApps\"
Copy-Item .\nanofile-cli.exe "$env:LOCALAPPDATA\Microsoft\WindowsApps\"
```

`WindowsApps` 默认已在系统 PATH 中；未复制时请在 `cli/` 目录下使用 `.\nf.exe`。以下命令中的裸 `nf` 均假定已完成上述任一安装方式。

- **毫秒级全盘极速检索**：`nf search "财务报表" --ext xlsx --limit 10`
- **文档正文全文检索**：`nf search "季度预算" --content --path "D:\Docs" --limit 10`
- **读取文件内容**：`nf cat "D:\docs\config.json" --limit 500`
- **写入文件内容**：`nf write "D:\test.txt" "hello" --overwrite`
- **浏览目录**：`nf ls "D:\Projects" --limit 20`
- **安全移入回收站**：`nf trash "D:\temp.log"` (防意外损毁，支持系统撤回)
- **物理与媒体元数据**：`nf meta "D:\video.mp4" --media --json`
- **标签库管理**：`nf tag list` / `nf tag set "D:\doc.pdf" "Work" "Important"`
- **快速访问与收藏**：`nf fav list` / `nf fav add "D:\Projects"`
- **原生 MCP 工具直通**：`nf call search_items '{"query":"合同"}' --json`
- **完整 CLI 文档**：详见 [`cli/README.md`](cli/README.md)。

---

### 🌐 4. 全球与国内主流 Agent 平台兼容矩阵 (21+ 平台全覆盖)

无论您使用的是国外前沿 Agent 还是国内自研 AI 编程/工作流平台，NanoFile 均能无缝适配：

#### 🌍 国外主流 Agent 平台 (11 款)

| 平台名称                   | 适配协议 / 载体                | 接入方式                                                                                                |
| :------------------------- | :----------------------------- | :------------------------------------------------------------------------------------------------------ |
| **Claude** (Anthropic)     | 原生 MCP (`stdio`)             | `claude_desktop_config.json` 配置 `nanofile.exe --mcp`                                                  |
| **Cursor**                 | 原生 MCP + `.cursorrules`      | Cursor Settings > MCP Servers 添加，复制 [`.cursorrules`](plugins/cursor/.cursorrules) 到项目           |
| **GitHub Copilot**         | 原生 MCP + Copilot Rules       | VS Code Copilot MCP 设置，自动识别 [`.github/copilot-instructions.md`](.github/copilot-instructions.md) |
| **Google Antigravity**     | 原生 MCP + `plugin.json`       | 官方原生识别根目录 [`plugin.json`](plugin.json) 与 `skills/`                                            |
| **OpenCode** (Continue)    | 原生 MCP (`stdio`)             | Continue / OpenCode `config.json` 中配置 `nanofile`                                                     |
| **OpenAI Codex**           | 官方插件市场 (Marketplace)     | `codex plugin marketplace add xiaode-ai/nanofile-connector`，安装 `nanofile`                            |
| **xAI Grok**               | Function Calling (Tool Schema) | 调用 [`mcp/schema.json`](mcp/schema.json) 工具声明                                                      |
| **OpenClaw**               | 原生 MCP 客户端                | 直接配置本地 MCP 服务端命令 `nanofile.exe --mcp`                                                        |
| **Hermes** (Nous Research) | Tool Calling / Schema          | 导入 [`mcp/schema.json`](mcp/schema.json) 工具规范                                                      |
| **Inflection Pi**          | 开放工具定义                   | 参照 [`mcp/schema.json`](mcp/schema.json) 进行外部 Tool 绑定                                            |
| **Bionic** (Bionic-GPT)    | 原生 MCP 客户端                | 在 Bionic 连接面板中添加本地 MCP stdio 实例                                                             |

#### 🇨🇳 国内主流 Agent 平台 (11 款)

| 平台名称                         | 适配协议 / 载体           | 接入方式                                                                                                  |
| :------------------------------- | :------------------------ | :-------------------------------------------------------------------------------------------------------- |
| **字节跳动 Trae**                | 原生 MCP (`stdio`)        | Trae 设置 > MCP 面板添加 `nanofile.exe --mcp`，或使用 [`plugins/trae/mcp.json`](plugins/trae/mcp.json)    |
| **字节跳动 豆包 / 扣子**         | 豆包智能体 / OpenAPI 规范 | 扣子导入 [`plugins/doubao/openapi.json`](plugins/doubao/openapi.json)，一键发布至豆包 AI 个人助手与电脑端 |
| **Kimi Code** (月之暗面)         | 原生 MCP 协议             | 客户端设置中添加本地 MCP 扩展命令                                                                         |
| **阿里通义灵码 Qoder**           | 原生 MCP + 规则上下文     | IDE 设置中注册本地 MCP 服务端，配置代码库规则                                                             |
| **智谱 ZCode** (CodeGeeX)        | 原生 MCP 扩展             | 插件设置中填写 `nanofile.exe --mcp` 即可接入                                                              |
| **MiniMax Code** (海螺/星野)     | Function Calling / MCP    | 导入工具定义或配置本地 Stdio 管道                                                                         |
| **DeepSeek Harness**             | 标准 Function Calling     | 导入 [`mcp/schema.json`](mcp/schema.json) 声明                                                            |
| **腾讯 WorkBuddy**               | 企业级自定义工具 / Schema | 在机器人/工作流后台导入 [`mcp/schema.json`](mcp/schema.json) 工具规范                                     |
| **百度度伴 DuMate** (文心智能体) | 文心智能体 Tool Schema    | 智能体开发平台导入 [`mcp/schema.json`](mcp/schema.json) 工具声明                                          |
| **腾讯 Marvis**                  | 智能体 Tool Schema        | 导入 [`mcp/schema.json`](mcp/schema.json) 规范作为系统辅助工具                                            |
| **QClaw**                        | 原生 MCP 客户端协议       | 直接挂载 `nanofile.exe --mcp` 本地运行实例                                                                |

---

### 🚀 5. 版本发布与 Git 标签同步机制 (Release & Tag Sync)

本仓库建立了一键自动化版本自增与全平台清单同步标准。

#### 每次提交规范：
每次代码修改与发布，统一执行：

```bash
# 自动递增版本号 (0-99 进位制)、更新所有清单、提交 Git、打本地 Tag、推送分支与云端 Tag、并自动创建 GitHub Release
npm run release "feat: your commit message"
# 或直接调用：
node scripts/bump_version.mjs "feat: your commit message"
```

该脚本将自动执行以下完整流水线：
1. **多清单版本自动同步**：递增版本号并写入 `plugin.json`、`plugins/manifest.json`、`.claude-plugin/plugin.json`、`.codex-plugin/plugin.json`、`.claude-plugin/marketplace.json`、`plugins/doubao/manifest.json`、`plugins/doubao/openapi.json` 及 `package.json`；
2. **Git 暂存与提交**：`git add -A` 并提交 `release: v<version> - <commit_message>`；
3. **本地 Git Tag 创建**：自动打上 `v<version>` 标签；
4. **云端 Git 同步**：同步推送到 `origin main` 与 `origin v<version>`；
5. **GitHub Release 创建**：调用 `gh release create` 自动创建云端 Release；
6. **GitHub Actions 自动发布保障**：云端配置了 [`.github/workflows/release.yml`](.github/workflows/release.yml)，直接向 `main` 推送提交时若未手动改号或打标，会自动按 0-99 进位制递增版本号、提交清单、打标签并创建 Release。

---

## 🛡️ License

- **Repository License**: [MIT License](LICENSE) (Open for all MCP tool definitions, skill prompts, and plugin manifests).
- **NanoFile Desktop**: Distributed and protected under the Microsoft Store End User License Agreement.
