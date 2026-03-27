#!/usr/bin/env node

/**
 * uninstall.js — 从各 IDE 的全局目录中移除已安装的 skill
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const DIST_DIR = path.join(__dirname, 'dist');
const HOME = os.homedir();

const TARGETS = {
  claude: path.join(HOME, '.claude', 'skills'),
  antigravity: path.join(HOME, '.gemini', 'antigravity', 'global_skills'),
  cursor: path.join(HOME, '.cursor', 'rules'),
};

/**
 * 主逻辑
 */
function uninstall() {
  if (!fs.existsSync(DIST_DIR)) {
    console.log('⚠️  dist/ 不存在，无需卸载');
    return;
  }

  const results = [];

  for (const [ide, targetDir] of Object.entries(TARGETS)) {
    const distIdeDir = path.join(DIST_DIR, ide);
    if (!fs.existsSync(distIdeDir) || !fs.existsSync(targetDir)) {
      continue;
    }

    if (ide === 'cursor') {
      const files = fs.readdirSync(distIdeDir);
      let removed = 0;
      for (const file of files) {
        const targetFile = path.join(targetDir, file);
        if (fs.existsSync(targetFile)) {
          fs.unlinkSync(targetFile);
          removed++;
        }
      }
      if (removed > 0) results.push(`🗑️  ${ide}：移除 ${removed} 个 skill`);
    } else {
      const skills = fs.readdirSync(distIdeDir).filter(name => {
        return fs.statSync(path.join(distIdeDir, name)).isDirectory();
      });
      let removed = 0;
      for (const skill of skills) {
        const targetSkillDir = path.join(targetDir, skill);
        if (fs.existsSync(targetSkillDir)) {
          fs.rmSync(targetSkillDir, { recursive: true });
          removed++;
        }
      }
      if (removed > 0) results.push(`🗑️  ${ide}：移除 ${removed} 个 skill`);
    }
  }

  if (results.length === 0) {
    console.log('ℹ️  没有需要卸载的 skill');
  } else {
    console.log('\n🧹 卸载结果：');
    results.forEach(r => console.log(`   ${r}`));
    console.log();
  }
}

uninstall();
