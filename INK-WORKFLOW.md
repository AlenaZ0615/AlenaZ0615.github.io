# Ink 故事开发工作流

##  快速开始

### 修改 .ink 文件后的步骤

1. **编辑** `.ink` 源文件（如 `public/ink-stories/foot-binding.ink`）
2. **编译** 为 JSON：
   ```bash
   npm run ink
   ```
3. **刷新浏览器** - 新的内容会立即显示

### 构建生产版本

```bash
npm run build:ink  # 自动编译 + 构建
# 或
npm run ink && npm run build
```

## 🔄 为什么需要编译？

### 性能对比

| 方式 | 加载速度 | 包体积 | 用户体验 |
|------|---------|--------|---------|
| 运行时编译 .ink | ~500ms+ | ~500KB | ❌ 看到"加载中..." |
| 预编译 JSON | ~50ms | ~50KB | ✅ 立即显示 |

### 工作原理

`ink-story.js` 组件采用**混合策略**：
1. **优先加载** `.json` 文件（如果存在）→ 超快 
2. **回退到** 运行时编译 `.ink`（如果 JSON 不存在）→ 较慢但可用

## ️ 常用命令

```bash
# 开发时重新编译所有 ink 故事
npm run ink

# 构建生产版本（包含 ink 编译）
npm run build:ink

# 只编译，不构建
npm run ink

# 启动开发服务器
npm run dev
```

## 📁 文件结构

```
public/ink-stories/
── foot-binding.ink      # 源文件（可编辑）
├── foot-binding.json     # 编译产物（自动生成）
└── ...
```

## 💡 最佳实践

### ✅ 推荐做法
- 始终编辑 `.ink` 源文件
- 修改后立即运行 `npm run ink`
- Git 提交时同时包含 `.ink` 和 `.json`
- 使用 `npm run build:ink` 构建生产版本

### ❌ 避免的做法
- 不要直接编辑 `.json` 文件（会被覆盖）
- 不要忘记编译就提交代码
- 不要在生产环境依赖运行时编译（性能差）

## 🔍 调试技巧

### 查看编译错误
```bash
npm run ink
# 如果有语法错误，会显示详细错误信息
```

### 强制使用运行时编译（开发调试）
临时删除 `.json` 文件，让组件回退到运行时编译：
```bash
rm public/ink-stories/foot-binding.json
# 刷新页面，会看到编译过程和可能的错误
```

### 检查 JSON 是否最新
比较文件修改时间：
```bash
ls -l public/ink-stories/*.ink public/ink-stories/*.json
```

## 🚀 CI/CD 集成

如果使用 GitHub Actions 或其他 CI 工具，确保构建前编译 ink：

```yaml
# 示例 GitHub Actions
steps:
  - run: npm ci
  - run: npm run ink      # 编译 ink 故事
  - run: npm run build    # 构建 Astro
```

## ❓ 常见问题

**Q: 我改了 .ink 但页面没变化？**  
A: 忘记运行 `npm run ink` 了！编译后刷新页面即可。

**Q: 可以直接编辑 .json 吗？**  
A: 不建议。.json 是自动生成的，下次编译会被覆盖。

**Q: 开发时必须每次手动编译吗？**  
A: 是的，但只需 1-2 秒。可以养成"改完即编译"的习惯。

**Q: 为什么不自动监听 .ink 文件变化？**  
A: Astro 的 dev server 已经很快了，额外监听会增加复杂度。手动编译更可控。

---

**总结**：编辑 `.ink` → `npm run ink` → 刷新浏览器 
