# Prompt Mentor 安装指南

## 方式一：从源码构建

### 环境准备

1. **安装 Node.js (>= 18)**
   - 访问 https://nodejs.org/ 下载安装

2. **安装 Rust**
   - 访问 https://rustup.rs/ 或使用: `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`
   - Windows 用户下载: https://rust-lang.github.io/rustup/installers/index.html

3. **安装 Visual Studio C++ 构建工具** (仅 Windows)
   - 下载: https://visualstudio.microsoft.com/visual-cpp-build-tools/
   - 安装时勾选 "使用 C++ 的桌面开发"

### 构建步骤

```bash
# 1. 进入项目目录
cd PromptMentor-Desktop

# 2. 安装前端依赖
npm install

# 3. 【重要】配置 API Key
# 编辑 src-tauri/src/main.rs，将 YOUR_ZHIPU_API_KEY_HERE 替换为你的智谱 AI API Key

# 4. 构建应用
npm run tauri:build
```

构建完成后，安装包位于:
- Windows: `src-tauri/target/release/bundle/msi/`
- 便携版: `src-tauri/target/release/Prompt Mentor.exe`

## 方式二：开发模式运行

```bash
npm install
npm run tauri:dev
```

## 获取智谱 AI API Key

1. 访问 https://open.bigmodel.cn/
2. 注册/登录账号
3. 进入"API Keys"页面创建新密钥
4. 将密钥复制到 `src-tauri/src/main.rs` 文件中

## 系统要求

- Windows 10/11 (64位)
- macOS 10.15+ (如需构建 Mac 版本)
- Linux (Ubuntu 18.04+ 等)

## 故障排除

| 问题 | 解决方案 |
|------|----------|
| 构建失败，提示缺少工具 | 确保安装了 VS C++ 构建工具 |
| API 请求失败 | 检查 API Key 是否正确，网络是否通畅 |
| 图标缺失 | 运行 `npm run tauri icon icon.png` 生成 |
| 权限不足 | 以管理员身份运行终端 |
