#!/usr/bin/env node

/**
 * install.js — 将 dist/ 中的 skill 文件部署到各 IDE 的全局目录
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const DIST_DIR = path.join(__dirname, 'dist');
const HOME = os.homedir();

// 各 IDE 的全局 skill 安装路径
const TARGETS = {
  claude: path.join(HOME, '.claude', 'skills'),
  antigravity: path.join(HOME, '.gemini', 'antigravity', 'global_skills'),
  cursor: path.join(HOME, '.cursor', 'rules'),
};

/**
 * 确保目录存在
 */
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

/**
 * 递归复制目录
 */
function copyDir(src, dest) {
  ensureDir(dest);
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

/**
 * 主逻辑
 */
function install() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('❌ dist/ 目录不存在，请先运行 npm run build');
    process.exit(1);
  }

  const results = [];

  for (const [ide, targetDir] of Object.entries(TARGETS)) {
    const distIdeDir = path.join(DIST_DIR, ide);
    if (!fs.existsSync(distIdeDir)) {
      results.push(`⚠️  ${ide}：dist/${ide}/ 不存在，跳过`);
      continue;
    }

    // 检查目标 IDE 目录的父目录是否存在（判断用户是否安装了该 IDE）
    const parentDir = path.dirname(targetDir);
    if (!fs.existsSync(parentDir)) {
      results.push(`⏭️  ${ide}：未检测到安装（${parentDir} 不存在），跳过`);
      continue;
    }

    ensureDir(targetDir);

    if (ide === 'cursor') {
      // Cursor：直接复制 .mdc 文件
      const files = fs.readdirSync(distIdeDir);
      for (const file of files) {
        fs.copyFileSync(path.join(distIdeDir, file), path.join(targetDir, file));
      }
      results.push(`✅ ${ide}：${files.length} 个 skill → ${targetDir}`);
    } else {
      // Claude / Antigravity：复制 skill 目录
      const skills = fs.readdirSync(distIdeDir).filter(name => {
        return fs.statSync(path.join(distIdeDir, name)).isDirectory();
      });
      for (const skill of skills) {
        copyDir(path.join(distIdeDir, skill), path.join(targetDir, skill));
      }
      results.push(`✅ ${ide}：${skills.length} 个 skill → ${targetDir}`);
    }
  }

  console.log('\n📦 安装结果：');
  results.forEach(r => console.log(`   ${r}`));
  console.log();
}

install();
