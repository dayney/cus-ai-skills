#!/usr/bin/env node

/**
 * cli.js — 一键构建 + 安装
 * 使用方式：npx github:dayney/cus-ai-skills
 */

const { execFileSync } = require('child_process');
const path = require('path');

const rootDir = __dirname;

console.log('🚀 cus-ai-skills — 跨 IDE Skill 安装器\n');

// 步骤 1：构建
console.log('📦 Step 1: 构建 dist/...');
execFileSync('node', [path.join(rootDir, 'build.js')], { stdio: 'inherit', cwd: rootDir });

// 步骤 2：安装
console.log('\n📥 Step 2: 安装到各 IDE...');
execFileSync('node', [path.join(rootDir, 'install.js')], { stdio: 'inherit', cwd: rootDir });

console.log('🎉 完成！');
