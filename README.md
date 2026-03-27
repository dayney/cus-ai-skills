# cus-ai-skills

跨 IDE 的 AI Skill 集合，支持 **Claude Code**、**Antigravity**、**Cursor**。

## 安装

```bash
npx github:dayney/cus-ai-skills
```

一键完成构建 + 部署到所有已安装的 IDE。

## 命令

| 命令 | 说明 |
| ---- | ---- |
| `npm run build` | 从 `src/` 构建各 IDE 格式到 `dist/` |
| `npm run install-skills` | 将 `dist/` 部署到各 IDE 全局目录 |
| `npm run uninstall-skills` | 从各 IDE 全局目录移除已安装的 skill |
| `npm run setup` | 构建 + 安装（一键完成） |

## 添加新 Skill

1. 在 `src/` 下新建目录，如 `src/my-skill/`
2. 创建 `index.md`，包含 YAML frontmatter：

```markdown
---
name: my-skill
description: 何时触发此 skill 的描述
---

Skill 正文内容...
```

3. 运行 `npm run setup`

## 目录结构

```text
src/           → Skill 源文件（唯一真相来源）
dist/          → 构建产物（各 IDE 适配格式）
  ├── claude/       → Claude Code 格式
  ├── antigravity/  → Antigravity 格式
  └── cursor/       → Cursor 格式
```

## 支持的 IDE

| IDE | 安装路径 |
| ---- | ---- |
| Claude Code | `~/.claude/skills/` |
| Antigravity | `~/.gemini/antigravity/global_skills/` |
| Cursor | `~/.cursor/rules/` |
