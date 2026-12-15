---
name: nanofile-items
description: Universal item search and cross-location lifecycle operations (move, copy, rename, recycle, restore, remote/portable delete) across files, folders, archives, remote storage, portable devices, and virtual views using NanoFile.
---

# NanoFile 项目读写技能 (Item Management)

统一处理文件和文件夹的通用检索与基础生命周期操作。

## 适用场景

- 用户需要通用检索项目（不限文件或目录）。
- 用户需要移动、复制、重命名项目，或将项目安全移入 Windows 回收站。
- 用户需要对多个项目执行批量移动、复制或删除。

## 包含工具 (4 个)

### 1. `search_items` (唯一全能检索工具)

全能项目检索，支持限定类型（搜索项目/搜索文件/搜索文件夹）、扩展名后缀过滤、搜索范围与模式。

#### 搜索类型与防重复搜索准则（重要）

- **搜索项目 (`item_type: "all"`, 默认)**：**包含文件、文件夹的搜索**。一次检索即可返回匹配的所有文件与文件夹。如果执行了“搜索项目”，结果已全量包含，**严禁**再分别调用 `file` 和 `folder` 重复搜索！
- **搜索文件 (`item_type: "file"`)**：**仅文件搜索**。仅在明确只需要查找文件时使用。
- **搜索文件夹 (`item_type: "folder"`)**：**仅文件夹搜索**。仅在明确只需要查找文件夹/目录时使用。

> ⚠️ **AI 行为准则**：三选一。请根据用户的实际意图选择最契合的一种搜索类型。**严禁对同一查询词连续/重复发起 3 种类型的多次调用**。

```json
{
  "query": "invoice_2026",
  "search_target": "name", // "name" (按名称/路径检索，默认) | "content" (检索纯文本/代码/Office/PDF正文内容并返回摘要与行号)
  "item_type": "all", // "all" (搜索项目：包含文件与文件夹，默认) | "file" (搜索文件：仅文件) | "folder" (搜索文件夹：仅文件夹)
  "extensions": ["pdf", "xlsx"], // 可选，限定扩展名（如仅搜指定后缀文件）
  "scope": "common", // "common" (常用，默认) | "global" (全局全盘) | "directory" (目录)
  "directory_path": "D:\\Work", // 当 scope 为 "directory" 时提供
  "mode": "auto", // "auto" (自适应) | "turbo" (极速) | "realtime" (实时)
  "min_size": 1024, // 可选，最小字节数过滤
  "max_size": 10485760, // 可选，最大字节数过滤
  "offset": 0, // 可选，分页偏移量
  "max_results": 50,
  "fields": ["accessed_at", "is_hidden", "tags"] // 可选，附加任意属性字段或传 ["all"]
}
```

返回结果包含搜索耗时统计（整数显示与自动进位单位，如 `450µs`、`15ms`、`2s`）与命中的条目清单：

```json
{
  "elapsed": "15ms",
  "elapsed_ms": 15,
  "total": 2,
  "items": [
    {
      "name": "invoice_2026.pdf",
      "path": "D:\\Work\\invoice_2026.pdf",
      "is_dir": false,
      "size": 1048576
    }
  ]
}
```

### 2. `operate_item`

对单个项目执行移动、复制、重命名、安全移入回收站（`recycle`）、从回收站还原（`restore`），或在远程 VFS / 便携设备 / 回收站内执行受控删除（`delete`）；同步支持压缩包内文件提取复制（`archive.zip\file` -> 本地）与入包添加（本地 -> `archive.zip`）。

```json
{
  "operation": "recycle", // "move" | "copy" | "rename" | "recycle" | "restore" | "delete"
  "source_path": "C:\\Users\\Username\\Documents\\draft.docx",
  "target_path": "C:\\Users\\Username\\Documents\\archived.docx" // move/copy/rename 时需要
}
```

> **安全策略**：
>
> - 本地普通文件/目录删除统一走 `recycle`（移入 Windows 回收站），普通本地路径拒绝直接 `delete`；仅回收站内条目、远程存储或便携设备项允许 `delete`。
> - 回收站内条目可通过 `restore` 一键还原至原位置；系统关键目录（`C:\Windows`、启动项）及智能分类（`category://`）、隐私保险箱（`vault://`）等 受保护专属视图不提供 AI 接口接入。

### 3. `batch_operate_items`

批量移动、复制、移入回收站、还原或受控删除多个项目；目标目录支持本地路径、快捷别名、远程协议、压缩包及便携设备路径。

```json
{
  "operation": "move", // "move" | "copy" | "recycle" | "restore" | "delete"
  "source_paths": ["D:\\Data\\file1.txt", "D:\\Data\\file2.txt"],
  "destination_directory": "D:\\Backup"
}
```

### 4. `check_transfer_conflicts`

移动或复制前预检目标目录中是否存在重名文件或文件夹冲突。

```json
{
  "sources": ["D:\\Data\\file1.txt", "D:\\Data\\folderA"],
  "dest_dir": "D:\\Backup",
  "operation": "copy"
}
```
