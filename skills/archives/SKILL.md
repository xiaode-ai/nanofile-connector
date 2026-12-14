---
name: nanofile-archives
description: Compress files/folders into ZIP archives, extract archives, and append items into existing ZIP packages using NanoFile.
---

# NanoFile 归档读写技能 (Archive Operations)

提供无界面静默打包、多格式批量解压与向已有 ZIP 归档追加条目的能力。

## 包含工具 (3 个)

### 1. `compress_items`

将多个文件或文件夹打包压缩为 `.zip` 归档保存至目标目录。

```json
{
  "sources": ["D:\\Work\\report.docx", "D:\\Work\\assets"],
  "dest_dir": "D:\\Backups"
}
```

### 2. `extract_archives`

批量解压 `.zip`、`.7z`、`.rar`、`.tar`、`.gz` 压缩包到目标目录下的独立子文件夹。

```json
{
  "sources": ["D:\\Backups\\bundle.zip"],
  "dest_dir": "D:\\Extracted"
}
```

### 3. `add_to_archive`

向已有的 `.zip` 压缩包追加新的文件或文件夹（支持 `inner_dir` 子目录并阻止目录穿越）。

```json
{
  "archive_path": "D:\\Backups\\bundle.zip",
  "sources": ["D:\\Work\\appendix.md"],
  "inner_dir": "docs"
}
```
