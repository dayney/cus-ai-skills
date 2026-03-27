#!/usr/bin/env node

/**
 * build.js — 从 src/ 构建各 IDE 适配格式到 dist/
 *
 * 读取 src/<skill-name>/index.md，根据 frontmatter 元数据，
 * 生成 Claude Code、Antigravity、Cursor 三种 IDE 的适配文件。
 */

const fs = require('fs');
const path = require('path');

const SRC_DIR = path.join(__dirname, 'src');
const DIST_DIR = path.join(__dirname, 'dist');

/**
 * 解析 Markdown 文件的 YAML frontmatter 和正文内容
 */
function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    return { metadata: {}, body: content };
  }

  const metadata = {};
  match[1].split('\n').forEach(line => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.slice(0, colonIndex).trim();
      const value = line.slice(colonIndex + 1).trim();
      metadata[key] = value;
    }
  });

  return { metadata, body: match[2] };
}

/**
 * 生成 Claude Code / Antigravity 格式的 SKILL.md
 */
function buildClaudeFormat(metadata, body) {
  return `---\nname: ${metadata.name}\ndescription: ${metadata.description}\n---\n${body}`;
}

/**
 * 生成 Cursor 格式的 .mdc 文件
 */
function buildCursorFormat(metadata, body) {
  return `---\ndescription: ${metadata.description}\nalwaysApply: false\n---\n${body}`;
}

/**
 * 确保目录存在
 */
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

/**
 * 主逻辑
 */
function build() {
  // 清理旧的 dist 目录
  if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true });
  }

  // 读取 src/ 下所有 skill 目录
  if (!fs.existsSync(SRC_DIR)) {
    console.error('❌ src/ 目录不存在');
    process.exit(1);
  }

  const skills = fs.readdirSync(SRC_DIR).filter(name => {
    return fs.statSync(path.join(SRC_DIR, name)).isDirectory();
  });

  if (skills.length === 0) {
    console.log('⚠️  src/ 下没有找到任何 skill');
    return;
  }

  let count = 0;

  for (const skillName of skills) {
    const indexPath = path.join(SRC_DIR, skillName, 'index.md');
    if (!fs.existsSync(indexPath)) {
      console.warn(`⚠️  跳过 ${skillName}：缺少 index.md`);
      continue;
    }

    const content = fs.readFileSync(indexPath, 'utf-8');
    const { metadata, body } = parseFrontmatter(content);

    if (!metadata.name || !metadata.description) {
      console.warn(`⚠️  跳过 ${skillName}：frontmatter 缺少 name 或 description`);
      continue;
    }

    // Claude Code
    const claudeDir = path.join(DIST_DIR, 'claude', skillName);
    ensureDir(claudeDir);
    fs.writeFileSync(path.join(claudeDir, 'SKILL.md'), buildClaudeFormat(metadata, body));

    // Antigravity
    const antigravityDir = path.join(DIST_DIR, 'antigravity', skillName);
    ensureDir(antigravityDir);
    fs.writeFileSync(path.join(antigravityDir, 'SKILL.md'), buildClaudeFormat(metadata, body));

    // Cursor
    const cursorDir = path.join(DIST_DIR, 'cursor');
    ensureDir(cursorDir);
    fs.writeFileSync(path.join(cursorDir, `${skillName}.mdc`), buildCursorFormat(metadata, body));

    count++;
    console.log(`✅ ${skillName}`);
  }

  console.log(`\n🎉 构建完成：${count} 个 skill → dist/`);
}

build();
