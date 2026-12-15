# NanoFile Connector & Copilot Instructions

When assisting with local file management, lightning filesystem search, or tag organization on Windows:

1. Use the registered NanoFile MCP tools (`nanofile.exe --mcp`):
   - `get_folder_tree`: Generate a folder or archive preview directory tree (structured nodes and Unicode box-drawing tree).
   - `get_file_outline`: Extract document preview catalog/outline and Markdown note expanded sections (outline headings, YAML frontmatter, wikilink/embed/file relations, sibling backlinks, external links, and footnotes; filter via `sections`).
   - `list_locations`: Discover all browsable drives, quick access folders, cloud drives, network shares, remote servers, WSL distros, portable devices, libraries, and virtual views.
   - `list_folder_contents`: Browse any physical, UNC/WSL, remote VFS (`ftp://`, `sftp://`, `webdav://`, `smb://`), portable (`::{...}`), archive (`.zip`, `.7z`, `.rar`), library (`.library-ms`), known folder alias (`desktop://`), or virtual view (`thispc://`, `favorites://`, `recent://`, `recycle://`, `tag://`, `apps://`).
   - `search_items`: Fast search across drives or any virtual/remote/archive directory.
   - `read_file_content`: Safe text file inspection across local, remote, archive, and portable device files.
   - `write_file_content`: Atomic file writing across local and remote VFS paths.
   - `get_item_metadata`: Unified property reader (supports `fields` selection and `include_dir_stats`).
   - `get_item_property`: Independent single-field property reader for any item attribute.
   - `set_item_properties`: Safe attribute writer (`is_readonly`, `is_hidden`, `tags`, `shortcut_target`).
2. Delete & Restore operations: use `operate_item` with `operation: "recycle"` (or CLI `nf trash`) for local items, `"restore"` (or `nf restore`) to restore Recycle Bin items, and `"delete"` only for remote VFS, portable devices, or Recycle Bin cleanup. Protected desktop views (Smart Categories `category://` and Privacy Vault `vault://`) have no AI connector interface.
3. Safety:
   - Writes to system-critical directories (`C:\Windows`, Startup folder) are blocked at the native engine level.
   - For directories requiring administrator permissions or elevated access, obtain explicit user confirmation before writing or deleting.
   - Do not read credential/key material (`.ssh` private keys, `.env` files, token stores) unless the user explicitly asks for that specific file.
4. **Release & Commit Workflow**:
   - Local releases can run `node scripts/bump_version.mjs "<commit message>"` (or `npm run release "<commit message>"`) to bump all 8 manifests (`plugin.json`, `plugins/manifest.json`, `.claude-plugin`, `.codex-plugin`, `plugins/doubao`, `package.json`), commit, tag, atomically push `main` and the tag, and create the GitHub Release.
   - Pushing directly to `main` (or merging a PR) without manually bumping manifests also triggers `.github/workflows/release.yml`, which automatically bumps all 8 manifests to the next version, commits, creates the `v*` tag, pushes both, and publishes the GitHub Release.
