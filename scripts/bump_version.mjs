import { readFileSync, writeFileSync, appendFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const defaultRootDir = resolve(__dirname, "..");

export const MANIFEST_TARGETS = [
  {
    path: "plugin.json",
    update: (d, version) => {
      d.version = version;
    },
  },
  {
    path: "plugins/manifest.json",
    update: (d, version) => {
      d.version = version;
    },
  },
  {
    path: ".claude-plugin/plugin.json",
    update: (d, version) => {
      d.version = version;
    },
  },
  {
    path: ".codex-plugin/plugin.json",
    update: (d, version) => {
      d.version = version;
    },
  },
  {
    path: ".claude-plugin/marketplace.json",
    update: (d, version) => {
      d.version = version;
      if (Array.isArray(d.plugins)) {
        d.plugins.forEach((p) => {
          p.version = version;
        });
      }
    },
  },
  {
    path: "plugins/doubao/manifest.json",
    update: (d, version) => {
      d.version = version;
    },
  },
  {
    path: "plugins/doubao/openapi.json",
    update: (d, version) => {
      if (d.info) {
        d.info.version = version;
      }
    },
  },
  {
    path: "package.json",
    update: (d, version) => {
      d.version = version;
    },
  },
];

/**
 * 解析标准三段式版本号（支持可选 v 前缀），无效格式返回 null
 */
export function parseSemver(version) {
  const match = String(version ?? "")
    .trim()
    .match(/^v?(\d+)\.(\d+)\.(\d+)$/);
  if (!match) return null;
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

/**
 * 比较两个三段式版本号大小（a > b 返回 1，相等返回 0，a < b 返回 -1）
 */
export function compareSemver(a, b) {
  const pa = parseSemver(a);
  const pb = parseSemver(b);
  if (!pa && !pb) return 0;
  if (!pa) return -1;
  if (!pb) return 1;
  for (let i = 0; i < 3; i += 1) {
    if (pa[i] > pb[i]) return 1;
    if (pa[i] < pb[i]) return -1;
  }
  return 0;
}

/**
 * 从候选版本号列表中选取最大值
 */
export function maxSemver(...versions) {
  let best = "0.0.0";
  let hasValid = false;
  for (const candidate of versions) {
    const parsed = parseSemver(candidate);
    if (!parsed) continue;
    const normalized = `${parsed[0]}.${parsed[1]}.${parsed[2]}`;
    if (!hasValid || compareSemver(normalized, best) > 0) {
      best = normalized;
      hasValid = true;
    }
  }
  return hasValid ? best : "1.0.0";
}

/**
 * 0-999 进位升级版本号:
 * 规则：major.minor.patch
 * patch 从 0 累加到 999；满 1000 时向 minor 进位，patch 归 0；
 * minor 从 0 累加到 999；满 1000 时向 major 进位，minor 归 0。
 */
export function bumpVersion(currentVersion, bumpType = "patch") {
  const parsed = parseSemver(currentVersion);
  let major = parsed ? parsed[0] : 1;
  let minor = parsed ? parsed[1] : 0;
  let patch = parsed ? parsed[2] : 0;

  if (bumpType === "major") {
    major += 1;
    minor = 0;
    patch = 0;
  } else if (bumpType === "minor") {
    patch = 0;
    minor += 1;
    if (minor > 999) {
      minor = 0;
      major += 1;
    }
  } else {
    patch += 1;
    if (patch > 999) {
      patch = 0;
      minor += 1;
      if (minor > 999) {
        minor = 0;
        major += 1;
      }
    }
  }

  return `${major}.${minor}.${patch}`;
}

/**
 * 读取仓库中已存在的所有 v* Git 标签版本号
 */
export function getExistingTagVersions(cwd = defaultRootDir) {
  try {
    const output = execSync('git tag -l "v*"', {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    return output
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => parseSemver(line) !== null)
      .map((line) => line.replace(/^v/, ""));
  } catch {
    return [];
  }
}

/**
 * 取清单版本号与已有最高 Git 标签版本号中的较大值作为递增基准
 */
export function resolveBaseVersion(pluginVersion, existingTagVersions = []) {
  return maxSemver(pluginVersion || "1.0.0", ...existingTagVersions);
}

/**
 * 将目标版本号同步写入全部 8 份连接器清单文件
 */
export function syncAllManifestVersions(
  newVersion,
  rootDir = defaultRootDir,
  { dryRun = false } = {},
) {
  const updatedFiles = [];
  for (const target of MANIFEST_TARGETS) {
    const filePath = resolve(rootDir, target.path);
    if (!existsSync(filePath)) continue;
    try {
      const fileContent = readFileSync(filePath, "utf8");
      const data = JSON.parse(fileContent);
      target.update(data, newVersion);
      if (!dryRun) {
        writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
      }
      updatedFiles.push(target.path);
    } catch (e) {
      console.warn(`[syncAllManifestVersions] 跳过更新 ${filePath}:`, e.message);
    }
  }
  return updatedFiles;
}

/**
 * 仅计算并同步更新全部清单文件中的版本号（供 CI 工作流或预检使用）
 */
export function bumpManifestsOnly({
  rootDir = defaultRootDir,
  bumpType = "patch",
  explicitVersion = "",
  existingTagVersions,
  dryRun = false,
  githubOutput = false,
} = {}) {
  const pluginJsonPath = resolve(rootDir, "plugin.json");
  const raw = readFileSync(pluginJsonPath, "utf8");
  const json = JSON.parse(raw);
  const oldVersion = json.version || "1.0.0";

  const tagVersions = Array.isArray(existingTagVersions)
    ? existingTagVersions
    : getExistingTagVersions(rootDir);
  const baseVersion = resolveBaseVersion(oldVersion, tagVersions);

  let newVersion;
  if (explicitVersion) {
    const parsed = parseSemver(explicitVersion);
    if (!parsed) {
      throw new Error(`无效的目标版本号: ${explicitVersion}`);
    }
    newVersion = `${parsed[0]}.${parsed[1]}.${parsed[2]}`;
  } else {
    newVersion = bumpVersion(baseVersion, bumpType);
  }

  const tagName = `v${newVersion}`;
  const updatedFiles = syncAllManifestVersions(newVersion, rootDir, { dryRun });

  if (githubOutput && !dryRun) {
    const outputFile =
      typeof githubOutput === "string"
        ? githubOutput
        : process.env.GITHUB_OUTPUT;
    if (outputFile) {
      appendFileSync(
        outputFile,
        `old_version=${oldVersion}\nnew_version=${newVersion}\ntag=${tagName}\n`,
        "utf8",
      );
    }
  }

  console.log(
    `🚀 [nanofile-connector] 版本号自增: ${baseVersion} -> ${newVersion} (清单原版本: ${oldVersion}${dryRun ? ", dry-run" : ""})`,
  );

  return {
    oldVersion,
    baseVersion,
    newVersion,
    tagName,
    updatedFiles,
  };
}

/**
 * 自动递增版本号、提交所有变更、原子推送分支与标签并创建 GitHub Release
 */
export function autoBumpAndRelease(
  commitMessage = "auto bump version",
  options = {},
) {
  const rootDir = options.rootDir || defaultRootDir;
  try {
    const result = bumpManifestsOnly({
      rootDir,
      bumpType: options.bumpType || "patch",
      explicitVersion: options.explicitVersion || "",
      dryRun: Boolean(options.dryRun),
    });

    if (options.dryRun) {
      return result.newVersion;
    }

    const { newVersion, tagName } = result;

    // Git 自动暂存所有改动并提交
    execSync("git add -A", {
      cwd: rootDir,
      stdio: "inherit",
    });
    execSync(`git commit -m "release: ${tagName} - ${commitMessage}"`, {
      cwd: rootDir,
      stdio: "inherit",
    });

    // 创建本地 Git Tag
    try {
      execSync(`git tag -a ${tagName} -m "Release ${tagName}"`, {
        cwd: rootDir,
        stdio: "inherit",
      });
    } catch (_) {
      execSync(`git tag -f -a ${tagName} -m "Release ${tagName}"`, {
        cwd: rootDir,
        stdio: "inherit",
      });
    }
    console.log(`🏷️ [nanofile-connector] 本地 Git 标签已创建: ${tagName}`);

    // 原子推送分支与标签到 GitHub 远程，避免分支与标签竞态
    execSync(`git push origin main ${tagName}`, {
      cwd: rootDir,
      stdio: "inherit",
    });
    console.log(`☁️ [nanofile-connector] 云端分支与 Git 标签已推送: ${tagName}`);

    // 使用 gh cli 自动创建 GitHub Release（若已存在则跳过）
    let releaseExists = false;
    try {
      execSync(`gh release view ${tagName}`, {
        cwd: rootDir,
        stdio: "ignore",
      });
      releaseExists = true;
    } catch {
      releaseExists = false;
    }

    if (releaseExists) {
      console.log(`ℹ️ [nanofile-connector] GitHub Release ${tagName} 已存在。`);
    } else {
      try {
        execSync(
          `gh release create ${tagName} --title "${tagName}" --generate-notes`,
          {
            cwd: rootDir,
            stdio: "inherit",
          },
        );
        console.log(
          `🎉 [nanofile-connector] GitHub Release 自动发布成功: ${tagName}`,
        );
      } catch (ghErr) {
        try {
          execSync(
            `gh release create ${tagName} --title "${tagName}" --notes "Release ${tagName} for NanoFile Agent Connector & Skills"`,
            {
              cwd: rootDir,
              stdio: "inherit",
            },
          );
          console.log(
            `🎉 [nanofile-connector] GitHub Release 自动发布成功 (固定说明): ${tagName}`,
          );
        } catch (fallbackErr) {
          console.warn(
            `⚠️ GitHub Release 创建跳过或需确认权限:`,
            fallbackErr.message,
          );
        }
      }
    }

    return newVersion;
  } catch (err) {
    console.error("❌ 自动发布与打标签失败:", err);
    process.exit(1);
  }
}

/**
 * 解析命令行参数
 */
export function parseCliArgs(argv) {
  let manifestsOnly = false;
  let dryRun = false;
  let githubOutput = false;
  let bumpType = "patch";
  let explicitVersion = "";
  const messageParts = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--manifests-only") {
      manifestsOnly = true;
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--github-output") {
      githubOutput = true;
    } else if (arg === "--type" && argv[i + 1]) {
      bumpType = argv[++i];
    } else if (arg.startsWith("--type=")) {
      bumpType = arg.slice("--type=".length);
    } else if (arg === "--version" && argv[i + 1]) {
      explicitVersion = argv[++i];
    } else if (arg.startsWith("--version=")) {
      explicitVersion = arg.slice("--version=".length);
    } else {
      messageParts.push(arg);
    }
  }

  return {
    manifestsOnly,
    dryRun,
    githubOutput,
    bumpType,
    explicitVersion,
    commitMessage: messageParts.join(" ") || "auto bump version",
  };
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const opts = parseCliArgs(process.argv.slice(2));
  if (opts.manifestsOnly) {
    bumpManifestsOnly({
      bumpType: opts.bumpType,
      explicitVersion: opts.explicitVersion,
      dryRun: opts.dryRun,
      githubOutput: opts.githubOutput,
    });
  } else {
    autoBumpAndRelease(opts.commitMessage, {
      bumpType: opts.bumpType,
      explicitVersion: opts.explicitVersion,
      dryRun: opts.dryRun,
    });
  }
}
