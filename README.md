# Prompt Mentor (提示词导师) Web 版

基于 Vue 3 + Vite 开发的智能提示词优化工具。

## 功能特点

- 🔍 **Prompt 诊断**: 分析你的提示词质量并给出优化建议
- 🏖️ **沙盒测试**: 测试和迭代你的提示词
- 📜 **历史记录**: 保存和查看诊断历史
- 📝 **一键复制**: 快速复制优化后的提示词
- 🌐 **Web 应用**: 无需安装，浏览器即可使用

## 技术栈

- **前端**: Vue 3 + Vue Router + Pinia
- **构建工具**: Vite
- **AI 接口**: 智谱 AI (GLM-4-Flash)

## 环境要求

- **Node.js** >= 18.x

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 API Key

复制 `.env.example` 为 `.env`，并填入你的智谱 AI API Key：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
VITE_ZHIPU_API_KEY=your_api_key_here
```

> 请前往 [智谱 AI 开放平台](https://open.bigmodel.cn/) 获取 API Key

### 3. 开发模式运行

```bash
npm run dev
```

### 4. 构建生产版本

```bash
npm run build
```

构建完成后，静态文件位于 `dist/` 目录下。

## 项目结构

```
PromptMentor-Desktop/
├── src/                    # Vue 前端代码
│   ├── views/             # 页面组件
│   ├── stores/            # Pinia 状态管理
│   ├── router/            # 路由配置
│   ├── App.vue            # 根组件
│   ├── main.js            # 入口文件
│   └── style.css          # 全局样式
├── dist/                  # 构建输出目录
├── package.json
├── vite.config.js
└── README.md
```

## 常见问题

### 1. 运行时 API 请求失败

- 检查 `.env` 中的 `VITE_ZHIPU_API_KEY` 是否正确配置
- 确认网络可以访问 `open.bigmodel.cn`
- 检查浏览器控制台是否有 CORS 错误（需要使用代理或配置后端转发）

### 2. 跨域问题

由于浏览器安全限制，直接调用智谱 AI API 可能会遇到 CORS 问题。解决方案：

- **开发环境**: 在 `vite.config.js` 中配置代理
- **生产环境**: 使用后端服务转发请求，或使用支持 CORS 的 API 网关

### 3. 如何部署

构建后的 `dist/` 目录可以部署到任何静态网站托管服务：

- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [GitHub Pages](https://pages.github.com)
- [Cloudflare Pages](https://pages.cloudflare.com)

## 许可证

MIT
