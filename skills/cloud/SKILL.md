---
name: nanofile-cloud-library
description: Manage on-demand cloud file hydration, offline pin state, cloud folder statistics, and Windows library folder memberships using NanoFile.
---

# NanoFile 云盘与文件库技能 (Cloud & Library Management)

支持云盘在线占位文件按需下载、固定/释放本地空间、容量统计以及 Windows 文件库（`.library-ms`）成员文件夹管理。

## 包含工具 (5 个)

### 1. `download_cloud_file`

触发单个仅联机云盘占位文件下载至本地。

```json
{
  "path": "C:\\Users\\Username\\OneDrive\\Archive.zip"
}
```

### 2. `set_cloud_pin_state`

批量设置云盘条目本地可用性：`pin: true` 始终保留本地副本；`pin: false` 释放本地空间为仅联机状态。

```json
{
  "paths": ["C:\\Users\\Username\\OneDrive\\Project"],
  "pin": true
}
```

### 3. `get_cloud_stats`

查询一个或多个云盘根目录或子目录的总逻辑大小、实际本地磁盘占用和文件总数。

```json
{
  "paths": ["C:\\Users\\Username\\OneDrive\\Documents"],
  "force_refresh": false
}
```

### 4. `add_library_folder`

将现有物理文件夹添加到指定的 Windows 文件库（`.library-ms`）包含列表中。

```json
{
  "library_path": "C:\\Users\\Username\\AppData\\Roaming\\Microsoft\\Windows\\Libraries\\Documents.library-ms",
  "folder_path": "D:\\Work\\Specs"
}
```

### 5. `remove_library_folder`

从 Windows 文件库包含列表中移除指定文件夹引用（不会删除磁盘上的实际文件）。

```json
{
  "library_path": "C:\\Users\\Username\\AppData\\Roaming\\Microsoft\\Windows\\Libraries\\Documents.library-ms",
  "folder_path": "D:\\Work\\Specs"
}
```
