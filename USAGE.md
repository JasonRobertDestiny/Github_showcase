# 项目使用说明

## 🚀 项目状态

✅ **已完成的功能：**
- React Router 多页面结构
- Showcase 页面组件
- 增强的项目卡片功能
- 真实 GitHub API 集成
- Vercel 部署准备

🔄 **当前状态：**
- 项目运行在 http://localhost:3001
- 已集成真实 GitHub API
- 支持项目筛选和搜索
- 响应式设计

## 🔧 配置说明

### 1. GitHub API 配置
在 `.env` 文件中设置：
```env
VITE_GITHUB_USERNAME=你的GitHub用户名
VITE_GITHUB_TOKEN=你的GitHub令牌（可选）
```

### 2. 获取 GitHub Token
1. 访问 GitHub Settings > Developer Settings > Personal Access Tokens
2. 生成新令牌，选择 `public_repo` 和 `read:user` 权限
3. 将令牌添加到 `.env` 文件

## 🎯 页面说明

### 主页 (/)
- Hero 区域
- 项目展示（前6个项目）
- 技能展示
- 关于我
- 联系方式

### Showcase 页面 (/showcase)
- 完整项目列表
- 高级筛选功能
- 搜索功能
- 统计信息

## 🛠️ 开发命令

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview

# 类型检查
npm run type-check
```

## 🎨 功能特性

### 项目展示
- 真实 GitHub 项目数据
- 项目筛选（按语言、星标、更新时间）
- 搜索功能
- 响应式设计
- 动画效果

### 技术栈
- React 18 + TypeScript
- Vite 构建工具
- Tailwind CSS
- Framer Motion 动画
- React Query 数据管理
- React Router 路由

## 🚀 部署

### Vercel 部署
1. 推送代码到 GitHub
2. 连接到 Vercel
3. 设置环境变量
4. 自动部署

### 环境变量
在 Vercel 中设置：
- `VITE_GITHUB_USERNAME`
- `VITE_GITHUB_TOKEN`（可选）

## 📱 浏览器支持

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🔍 故障排除

### 项目不显示
- 检查 GitHub 用户名是否正确
- 确认网络连接正常
- 检查 API 限制

### 样式问题
- 清除浏览器缓存
- 检查控制台错误
- 重新启动开发服务器

## 📞 支持

如有问题，请查看：
- 控制台错误信息
- 网络请求状态
- GitHub API 文档

---

**项目已准备就绪，可以开始使用！** 🎉