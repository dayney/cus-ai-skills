---
name: git-commit
description: Git commit 信息规范。当用户要求提交代码、写 commit message、执行 git commit 时，必须使用此规范格式。
---

当帮用户编写 Git commit message 时，**必须**遵循以下格式：

## 格式

```
type(scope): subject
```

- **type**：提交类型（必填），从下表选择
- **scope**：影响范围（可选），如模块名、组件名、文件名
- **subject**：简要描述（必填），第一个字母小写，结尾不加句号

## 提交类型

| type | 说明 |
|------|------|
| feat | 新功能 |
| fix | 修复 bug |
| docs | 文档变更 |
| style | 代码格式（不影响代码运行的变动） |
| refactor | 重构（既不是新功能，也不是修复 bug） |
| perf | 性能优化 |
| test | 增加或修改测试 |
| build | 构建打包相关 |
| ci | CI/CD 配置修改 |
| chore | 构建过程或辅助工具的变动 |
| revert | 回退、撤销 |
| init | 首次提交、初始化 |

## 示例

```
feat(auth): 添加用户登录功能
fix(api): 修复订单查询返回空数据的问题
docs(readme): 更新部署文档
refactor(utils): 抽取公共请求方法
style(global): 统一代码缩进为2空格
perf(list): 优化列表渲染性能
chore(deps): 升级 vite 到 6.0
```

## 注意事项

- scope 不是必填，但如果能明确影响范围则应填写
- subject 简洁明了，说清楚做了什么
