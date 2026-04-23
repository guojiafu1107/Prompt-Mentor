# Prompt Mentor - Cloudflare Workers 部署指南

## 部署架构

```
用户浏览器 → Cloudflare Workers → 智谱 AI API
              ↑
         API Key 保存在 Workers 环境变量中（安全）
```

## 部署步骤

### 第一步：部署 Cloudflare Worker

#### 方法 A：通过 Dashboard（推荐，最简单）

1. **登录 Cloudflare Dashboard**
   - 访问 https://dash.cloudflare.com
   - 注册/登录账号（免费）

2. **创建 Worker**
   - 点击左侧菜单 "Workers & Pages"
   - 点击 "Create application"
   - 选择 "Create Worker"
   - 输入名称如 `prompt-mentor-api`
   - 点击 "Deploy"

3. **编辑 Worker 代码**
   - 点击 "Edit code"
   - 删除默认代码
   - 复制 `worker.js` 的全部内容粘贴进去
   - 点击 "Save and deploy"

4. **设置环境变量（重要）**
   - 回到 Worker 页面
   - 点击 "Settings" → "Variables"
   - 点击 "Add variable"
   - Name: `ZHIPU_API_KEY`
   - Value: 你的智谱 AI API Key
   - 点击 "Encrypt"（加密保存）
   - 点击 "Save"

5. **获取 Worker 地址**
   - 在 Worker 页面找到类似 `https://prompt-mentor-api.你的用户名.workers.dev` 的地址
   - 复制这个地址

#### 方法 B：使用 Wrangler CLI

```bash
# 安装 Wrangler
npm install -g wrangler

# 登录 Cloudflare
wrangler login

# 修改 wrangler.toml 中的 name

# 设置 secret（API Key）
wrangler secret put ZHIPU_API_KEY
# 输入你的 API Key

# 部署
wrangler deploy
```

### 第二步：配置前端

1. **修改前端 API 地址**

   编辑 `src/views/HomeView.vue` 和 `src/views/SandboxView.vue`：

   ```javascript
   // 将 API_URL 改为你的 Worker 地址
   const API_URL = 'https://prompt-mentor-api.你的用户名.workers.dev'
   ```

2. **重新构建项目**

   ```bash
   npm run build
   ```

### 第三步：部署前端

#### 方案 1：Cloudflare Pages（推荐，与 Worker 同平台）

1. 在 Cloudflare Dashboard 选择 "Workers & Pages" → "Create application" → "Pages"
2. 上传 `dist/` 文件夹或连接 GitHub 仓库
3. 部署完成后即可获得网站地址

#### 方案 2：Vercel

```bash
# 安装 Vercel CLI
npm install -g vercel

# 部署
cd dist
vercel --prod
```

#### 方案 3：GitHub Pages

```bash
# 安装 gh-pages
npm install -g gh-pages

# 部署 dist 文件夹
gh-pages -d dist
```

## 测试

部署完成后，访问你的网站测试：

1. 打开诊断页面
2. 输入 Prompt 进行测试
3. 检查沙盒功能

## 费用说明

- **Cloudflare Workers**：每天 10 万次免费请求
- **Cloudflare Pages**：无限带宽，免费
- **智谱 AI**：根据使用量付费（GLM-4-Flash 很便宜）

## 安全优势

✅ API Key 永远不会暴露给浏览器  
✅ 可以通过 Workers 添加访问限制（如 IP 白名单）  
✅ 可以添加请求频率限制  
✅ 可以随时轮换 API Key 而不影响前端

## 故障排除

### Worker 返回 500 错误
- 检查环境变量 `ZHIPU_API_KEY` 是否正确设置
- 检查 Worker 日志（Dashboard → Workers → 你的 Worker → Logs）

### 前端 CORS 错误
- 确认 Worker 代码中的 CORS 头部配置正确
- 检查请求 URL 是否正确

### API 响应异常
- 在 Worker 日志中查看详细错误信息
- 确认智谱 AI API 状态正常
