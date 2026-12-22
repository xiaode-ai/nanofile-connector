---
name: nanofile-metadata
description: Inspect or update all file and folder properties uniformly or per-field, including timestamps (created/modified/accessed), hidden/readonly/system flags, recursive folder stats, tags, cloud status & occupied size, shortcut targets, default open-with app, media/document details, text metrics, 3D model geometry, frontmatter, local relations, backlinks across notes and code, external links, footnotes, and app metadata.
---

# NanoFile 属性读写技能 (Property Inspection & Management)

提供**统一全量属性接口**与**独立单字段接口**，全面开放文件及目录的所有基础、系统标志、时间、目录统计、标签、云盘占用、快捷方式、多媒体/文档、文本度量、3D 模型几何、Frontmatter 与应用属性。

## 包含工具 (4 个)

### 1. `get_item_metadata`（统一全量 / 多字段组合查询）

默认返回目标所有适用属性；支持传入 `fields` 选择单个或多个字段/分组别名，以及 `include_dir_stats: false` 跳过目录递归以获得毫秒级轻量响应。

```json
{
  "path": "D:\\Projects\\NanoFile\\README.md",
  "fields": ["accessed_at", "is_hidden", "cloud_state", "occupied_size", "tags", "frontmatter"]
}
```

- **可用分组别名**：`all`、`basic`、`flags`、`timestamps`、`dir_stats`、`tags`、`cloud`、`shortcut`、`media`、`text`、`model3d`、`frontmatter`、`insights`、`app`
- **常用单字段**：`name`、`path`、`location`、`extension`、`item_type`、`is_dir`、`is_file`、`is_symlink`、`is_app`、`size_bytes`、`is_readonly`、`is_hidden`、`is_system`、`is_archive`、`created_at`、`modified_at`、`accessed_at`、`item_count`、`file_count`、`dir_count`、`tags`、`is_cloud_item`、`cloud_state`、`occupied_size`、`shortcut`、`shortcut_target`、`media_details`、`width`、`height`、`aspect_ratio`、`duration`、`bitrate`、`frame_rate`、`page_count`、`char_count`、`line_count`、`text_details`、`model3d_details`、`model3d_dimensions`、`model3d_vertex_count`、`model3d_triangle_count`、`frontmatter`、`open_with`、`relations`、`backlinks`、`external_links`、`footnotes`、`app_info`
- **常用别名**：`default_app` → `open_with`、`links` → `external_links`、`size` → `size_bytes`、`parent_path` → `location`

### 2. `get_item_property`（独立单字段接口）

独立读取任意单个属性参数，不触发无关目录递归或域解析。

```json
{
  "path": "D:\\Models\\part.obj",
  "field": "model3d_vertex_count"
}
```

### 3. `get_media_metadata`（媒体、文档、3D 与 Frontmatter 深度属性）

提取音视频/图片分辨率与比例（`aspect_ratio`）、办公文档页数/字数、文本行数与字符数、3D 模型（OBJ/STL/PLY/OFF/glTF/GLB）包围盒尺寸/顶点/三角面，以及 Markdown YAML Frontmatter，支持 `fields` 筛选。

```json
{
  "path": "D:\\Projects\\video.mp4",
  "fields": ["width", "height", "aspect_ratio", "duration", "frame_rate"]
}
```

### 4. `set_item_properties`（受控修改可写属性）

在安全允许的用户目录内独立或批量更新 `is_readonly`、`is_hidden`、`tags` 与 `shortcut_target`。

```json
{
  "path": "D:\\Projects\\draft.txt",
  "is_hidden": true,
  "is_readonly": false
}
```
