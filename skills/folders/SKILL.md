---
name: nanofile-folders
description: Full location discovery, multi-protocol/virtual/physical folder traversal, recursive folder creation, default app configuration, and opening folders in NanoFile/Explorer/Terminal.
---

# NanoFile 文件夹读写技能 (Folder Management)

针对文件夹与所有可浏览位置的全量能力：位置发现、多类型目录遍历、递归新建目录、默认打开方式管理与打开目录。（注：目录搜索已全部由全能 `search_items` 统一承载，传入 `item_type: "folder"` 进行仅文件夹搜索；如果已执行过 `item_type: "all"` 搜索项目，则已涵盖文件夹，切勿重复调用）。

## 适用场景

- 发现当前电脑可用的全部盘符、快捷访问、云盘、网络共享、远程协议、WSL Linux、便携设备、Windows 文件库与虚拟视图入口。
- 列出任意本地文件夹、UNC 服务器/共享（`\\server` / `\\server\share`）、WSL 目录（`\\wsl.localhost\Ubuntu`）、远程存储（`ftp://` / `ftps://` / `sftp://` / `webdav://` / `webdavs://` / `smb://`）、便携设备（`::{...}` / `wpd://`）、压缩包（`.zip` / `.7z` / `.rar` 等及其子目录）、Windows 文件库（`.library-ms` / `libraries://`）、快捷别名（`desktop://` / `downloads://` / `documents://` / `pictures://` / `music://` / `videos://` / `home://`）及虚拟视图（`thispc://` / `favorites://` / `recent://` / `recycle://` / `tag://` / `tag://<name>` / `apps://` / `cloud://` / `network://` / `wsl://`）的内容。
- 智能分类（`category://`）与隐私保险箱（`vault://`）属于 受保护的桌面端专属视图，不提供 AI 接口接入。

- 需要生成文件夹或压缩包的完整目录树、纯目录结构骨架或 Unicode 盒线图（支持过滤 `node_modules`/`.git` 等噪声目录）。

## 包含工具 (7 个)

### 1. `list_locations`

一次发现并返回本机所有可用文件/文件夹入口，可按 `kind` 过滤（`all`、`drives`、`quick_access`、`cloud`、`network`、`wsl`、`portable`、`libraries`、`virtual`）。

```json
{
  "kind": "all",
  "include_counts": true
}
```

### 2. `get_folder_tree`

生成本地、云盘、UNC/WSL、远程存储或压缩包预览目录树，同时输出结构化节点、目录统计与标准 Unicode 盒线树文本（``tree_text``）。

```json
{
  "path": "D:\\Projects\\MyApp",
  "max_depth": 3,
  "include_files": true,
  "exclude_noise": true,
  "format": "both"
}
```

### 3. `list_folder_contents`

列出任意物理或虚拟目录的子项目（支持真实隐藏属性过滤、递归、分页及附加任意属性字段），默认返回名称、路径、是否为文件夹及文件大小；传入 `fields` 时按需附带对应属性。

```json
{
  "path": "D:\\Projects",
  "include_hidden": false,
  "recursive": false,
  "offset": 0,
  "limit": 50,
  "fields": ["accessed_at", "is_hidden", "tags"]
}
```

### 3. `create_folder`

递归新建文件夹（若父级不存在将自动级联创建），支持本地、UNC/WSL、快捷别名与远程 VFS 路径。

```json
{
  "path": "D:\\Projects\\2026\\Q4\\Reports"
}
```

### 4. `get_folder_default_app`

读取当前系统/应用为文件夹配置的默认打开方式。

```json
{}
```

### 5. `set_folder_default_app`

设置文件夹的默认打开方式。

```json
{
  "app": "nanofile" // "nanofile" | "explorer" | "terminal" | 自定义可执行程序路径
}
```

### 6. `open_folder`

打开物理、远程、便携设备或虚拟视图目录（默认使用已配置的默认打开方式，虚拟视图默认交由 NanoFile 打开，亦可显式指定目标）。

```json
{
  "path": "desktop://",
  "target": "default" // "default" | "nanofile" | "explorer" | "terminal"
}
```
