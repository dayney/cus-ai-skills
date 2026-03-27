# 跨 IDE Skill 仓库 — cus-ai-skills

## 架构

```
src/（源文件） → build.js（构建） → dist/（各 IDE 适配产物） → install.js（部署）
```

## 目录结构

```
cus-ai-skills/
├── package.json
├── README.md
├── build.js                  # 构建：从 src/ 生成各 IDE 格式到 dist/
├── install.js                # 部署：从 dist/ 复制到各 IDE 全局目录
├── uninstall.js              # 卸载：清理部署的文件
│
├── src/                      # 唯一真相来源
│   └── git-commit/
│       └── index.md          # skill 源文件（通用 Markdown）
│
├── dist/                     # 构建产物（git 可忽略或提交均可）
│   ├── claude/               # Claude Code 适配
│   │   └── git-commit/
│   │       └── SKILL.md
│   ├── antigravity/          # Antigravity 适配
│   │   └── git-commit/
│   │       └── SKILL.md
│   └── cursor/               # Cursor 适配
│       └── git-commit.mdc
│
└── .gitignore
```

## 各 IDE 部署目标

| dist 子目录 | 安装目标路径 |
|------------|-------------|
| `dist/claude/` | `~/.claude/skills/` |
| `dist/antigravity/` | `~/.gemini/antigravity/global_skills/` |
| `dist/cursor/` | `~/.cursor/rules/`（如存在） |

## 文件清单

### [NEW] package.json

```json
{
  "name": "cus-ai-skills",
  "version": "1.0.0",
  "description": "跨 IDE 的 AI Skill 集合",
  "scripts": {
    "build": "node build.js",
    "install-skills": "node install.js",
    "uninstall-skills": "node uninstall.js",
    "postinstall": "npm run build && npm run install-skills"
  }
}
```

### [NEW] src/git-commit/index.md

skill 源文件，纯 Markdown + 元数据 frontmatter。

### [NEW] build.js

从 `src/` 读取每个 skill，按各 IDE 格式写入 `dist/`：
- **Claude / Antigravity**：包裹 `name` + `description` 的 YAML frontmatter → [SKILL.md](file:///Users/krui/.claude/skills/vue/SKILL.md)
- **Cursor**：包裹 `description` + `alwaysApply` 的 YAML frontmatter → `.mdc`

### [NEW] install.js / uninstall.js

从 `dist/` 复制到各 IDE 全局目录，或清理。

## Verification Plan

1. `node build.js` → 检查 `dist/` 下三个子目录的产物
2. `node install.js` → 检查各 IDE 全局目录
3. 新开 Antigravity 对话，验证 commit 规范是否生效
