# 🚀 项目调试指南

## 当前状态
- ✅ 服务器运行在 http://localhost:3000
- ✅ GitHub Token 已配置
- ✅ 路由配置完成
- ✅ API 集成完成

## 调试步骤

### 1. 测试主页
访问 http://localhost:3000
- 检查页面是否正常加载
- 查看浏览器控制台是否有错误

### 2. 测试 Showcase 页面
访问 http://localhost:3000/showcase
- 检查是否能够正常跳转
- 查看项目数据是否加载

### 3. 测试 API 连接
访问 http://localhost:3000/test
- 查看 API 测试结果
- 检查 GitHub API 是否正常响应

## 常见问题

### 路由问题
如果页面无法跳转：
1. 检查浏览器控制台错误
2. 确认 React Router 正常工作
3. 验证路由配置

### API 问题
如果项目数据不显示：
1. 检查 GitHub Token 是否有效
2. 确认网络连接正常
3. 查看 API 请求限制

### 样式问题
如果页面显示异常：
1. 清除浏览器缓存
2. 检查 Tailwind CSS 配置
3. 验证样式文件路径

## 快速修复

### 重启开发服务器
```bash
# 停止当前服务器
# Ctrl+C

# 重新启动
npm run dev
```

### 清除缓存
```bash
# 清除 node_modules
rm -rf node_modules
npm install

# 清除浏览器缓存
# 在浏览器中按 Ctrl+Shift+R (Windows) 或 Cmd+Shift+R (Mac)
```

### 检查环境变量
确认 `.env` 文件包含：
```env
VITE_GITHUB_USERNAME=你的用户名
VITE_GITHUB_TOKEN=你的令牌
```

## 测试命令

```bash
# 测试构建
npm run build

# 测试类型检查
npm run type-check

# 预览生产版本
npm run preview
```

## 支持链接

- [GitHub API 文档](https://docs.github.com/en/rest)
- [React Router 文档](https://reactrouter.com/)
- [Vite 文档](https://vitejs.dev/)

---

**如果问题仍然存在，请检查浏览器控制台的具体错误信息。**