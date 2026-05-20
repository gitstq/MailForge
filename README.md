<p align="center">
  <img src="https://img.shields.io/npm/v/mailforge?style=flat-square&color=blue" alt="npm version" />
  <img src="https://img.shields.io/npm/l/mailforge?style=flat-square&color=green" alt="license" />
  <img src="https://img.shields.io/node/v/mailforge?style=flat-square&color=orange" alt="node version" />
  <img src="https://img.shields.io/bundlephobia/minzip/mailforge?style=flat-square&color=purple" alt="minzip size" />
  <img src="https://img.shields.io/github/repo-size/gitstq/MailForge?style=flat-square" alt="repo size" />
</p>

<p align="center">
  <b>MailForge</b> — Lightweight Open-Source Drag-and-Drop Email Template Editor Engine<br/>
  轻量级开源拖拽式邮件模板编辑器引擎
</p>

<p align="center">
  <a href="#简体中文">简体中文</a> | <a href="#繁體中文">繁體中文</a> | <a href="#english">English</a>
</p>

---

<h1 align="center" id="简体中文">🇨🇳 简体中文</h1>

## 🎉 项目介绍

<p align="center">
  <b>MailForge</b> 是一款轻量级、零依赖的开源拖拽式邮件模板编辑器引擎。<br/>
  基于纯 TypeScript 构建，采用 Web Components 标准，可与任意前端框架无缝集成。
</p>

### 🌟 为什么选择 MailForge？

| 特性 | 说明 |
|------|------|
| 🔬 **零依赖核心** | 纯 TypeScript 编写，无任何运行时依赖 |
| 🧩 **框架无关** | Web Component 编辑器，兼容 React / Vue / Angular / 原生 JS |
| 📐 **12 种积木块** | 文本、图片、按钮、分割线、间距、多列、社交链接、Hero、页眉、页脚、视频、自定义 HTML |
| 🎨 **9 套预设模板** | 欢迎邮件、限时促销、新闻通讯、订单确认、OTP、密码重置、活动邀请、账号注销、支付回执 |
| 📤 **3 种导出格式** | HTML（兼容 Outlook/Gmail/Apple Mail）、JSON、MJML |
| 🔄 **撤销/重做** | 支持 50 步历史记录 |
| ✅ **模板校验** | 内置校验引擎，确保模板合规 |
| 🏷️ **合并标签** | 支持 `{{variable}}` 语法 |
| 🛠️ **CLI 工具** | 构建、导出、校验、预览一条龙 |
| 🧪 **41 项测试** | 全部通过，质量有保障 |
| 🌓 **主题切换** | 深色/浅色主题自由切换 |
| 📱 **响应式设计** | 完美适配各种屏幕尺寸 |
| 🛡️ **XSS 防护** | 内置 HTML 消毒，安全无忧 |

---

## ✨ 核心特性

### 📦 12 种积木块类型

| 序号 | 积木块 | 说明 |
|:----:|--------|------|
| 1 | 📝 **文本块** | 富文本编辑，支持行内样式 |
| 2 | 🖼️ **图片块** | 响应式图片，支持链接 |
| 3 | 🔘 **按钮块** | 填充/描边/圆角样式，多种尺寸 |
| 4 | ➖ **分割线块** | 自定义粗细、颜色、样式 |
| 5 | ↕️ **间距块** | 可调节高度 |
| 6 | 📐 **多列块** | 多列布局 |
| 7 | 🔗 **社交链接块** | Facebook、Twitter、LinkedIn、Instagram、YouTube、GitHub |
| 8 | 🎯 **Hero 横幅块** | 全宽 Hero 区域，带 CTA 按钮 |
| 9 | 📋 **页眉块** | Logo、标题、导航 |
| 10 | 📎 **页脚块** | 公司信息、退订链接 |
| 11 | 🎬 **视频块** | 视频缩略图，带播放按钮 |
| 12 | 💻 **自定义 HTML 块** | 任意 HTML 内容 |

### 🎨 9 套预设模板

| 模板名称 | 适用场景 |
|----------|----------|
| `welcome` | 用户注册欢迎邮件 |
| `flash-sale` | 限时促销活动 |
| `newsletter` | 新闻通讯 / 周报 |
| `order-confirmation` | 订单确认通知 |
| `otp` | 一次性验证码 |
| `password-reset` | 密码重置 |
| `event-invitation` | 活动邀请函 |
| `account-deletion` | 账号注销确认 |
| `payment-receipt` | 支付回执 |

---

## 🚀 快速开始

### 📥 安装

```bash
npm install mailforge
```

### 🛠️ CLI 使用

```bash
# 从预设模板创建
npx mailforge preset welcome -o my-email.json

# 构建 HTML
npx mailforge build my-email.json -o output.html

# 导出为 MJML
npx mailforge export my-email.json -f mjml -o output.mjml

# 校验模板
npx mailforge validate my-email.json

# 启动预览服务器
npx mailforge serve my-email.json

# 查看所有预设模板
npx mailforge presets
```

### 💻 SDK 集成

```typescript
import { TemplateEngine, generateEmailHTML, MailForgeEditor } from 'mailforge';

// 创建引擎实例
const engine = new TemplateEngine();

// 添加积木块
engine.addBlock('hero');
engine.addBlock('text');
engine.addBlock('button');

// 导出 HTML
const html = generateEmailHTML(engine.getTemplate());

// 使用 Web Component 编辑器
// <mailforge-editor></mailforge-editor>
```

---

## 📖 详细使用指南

### 🔧 CLI 完整命令参考

| 命令 | 说明 | 示例 |
|------|------|------|
| `mailforge preset <name>` | 从预设创建模板 | `npx mailforge preset newsletter -o news.json` |
| `mailforge build <file>` | 构建为 HTML | `npx mailforge build template.json -o email.html` |
| `mailforge export <file>` | 导出为指定格式 | `npx mailforge export template.json -f mjml -o email.mjml` |
| `mailforge validate <file>` | 校验模板 | `npx mailforge validate template.json` |
| `mailforge serve <file>` | 启动预览服务器 | `npx mailforge serve template.json` |
| `mailforge presets` | 列出所有预设模板 | `npx mailforge presets` |

### 🧩 SDK API 参考

```typescript
import {
  TemplateEngine,       // 模板引擎核心类
  generateEmailHTML,    // 生成邮件 HTML
  MailForgeEditor,      // Web Component 编辑器
  validateTemplate,     // 模板校验
  exportToMJML,         // 导出为 MJML
  exportToJSON,         // 导出为 JSON
} from 'mailforge';
```

#### TemplateEngine 核心 API

```typescript
const engine = new TemplateEngine();

// 添加积木块
engine.addBlock('hero', { title: '欢迎', subtitle: '感谢注册' });
engine.addBlock('text', { content: '您的验证码是 {{otp_code}}' });
engine.addBlock('button', { text: '立即验证', url: 'https://example.com' });

// 撤销 / 重做
engine.undo();
engine.redo();

// 获取模板数据
const template = engine.getTemplate();

// 导出
const html = generateEmailHTML(template);
const mjml = exportToMJML(template);
const json = exportToJSON(template);

// 校验
const result = validateTemplate(template);
```

#### Web Component 编辑器

```html
<!-- 引入样式 -->
<link rel="stylesheet" href="node_modules/mailforge/dist/styles/editor.css">

<!-- 使用编辑器组件 -->
<mailforge-editor
  theme="light"
  locale="zh-CN"
  template-url="./my-template.json"
></mailforge-editor>
```

### 🏷️ 合并标签

MailForge 支持在文本块中使用 `{{variable}}` 语法的合并标签：

```typescript
engine.addBlock('text', {
  content: '尊敬的 {{user_name}}，您的订单 {{order_id}} 已确认。'
});
```

支持的内置变量：

| 变量 | 说明 |
|------|------|
| `{{user_name}}` | 用户名 |
| `{{user_email}}` | 用户邮箱 |
| `{{otp_code}}` | 验证码 |
| `{{order_id}}` | 订单号 |
| `{{company_name}}` | 公司名称 |
| `{{unsubscribe_url}}` | 退订链接 |

### 🛡️ XSS 防护

MailForge 内置 HTML 消毒机制，自动过滤危险标签和属性：

- 自动移除 `<script>`、`<iframe>`、`<object>` 等危险标签
- 过滤 `onclick`、`onerror` 等事件属性
- 保留安全的邮件兼容样式

---

## 💡 设计思路与迭代规划

### 🎯 设计理念

1. **零依赖哲学** — 核心引擎不依赖任何第三方库，确保极致轻量和可控性
2. **框架无关** — 基于 Web Components 标准，可在任何前端环境中使用
3. **邮件兼容优先** — 生成的 HTML 兼容主流邮件客户端（Outlook、Gmail、Apple Mail）
4. **渐进增强** — 核心功能独立可用，编辑器 UI 按需加载
5. **安全第一** — 内置 XSS 防护，保障邮件安全

### 📅 迭代规划

- [x] v1.0.0 — 核心引擎 + 12 种积木块 + CLI + 9 套预设
- [ ] v1.1.0 — 可视化拖拽编辑器增强（实时预览、快捷键）
- [ ] v1.2.0 — 自定义积木块插件系统
- [ ] v1.3.0 — 国际化（i18n）支持
- [ ] v2.0.0 — 协作编辑 + 版本管理

---

## 📦 打包与部署指南

### 🔨 本地构建

```bash
# 克隆仓库
git clone https://github.com/gitstq/MailForge.git
cd MailForge

# 安装依赖
npm install

# 开发模式（监听文件变化）
npm run dev

# 生产构建
npm run build

# 运行测试
npm test

# 类型检查
npm run lint
```

### 📤 发布到 npm

```bash
# 登录 npm
npm login

# 构建并发布
npm run build
npm publish
```

### 🌐 部署到 CDN

构建产物位于 `dist/` 目录，可直接部署到任意 CDN：

```
dist/
├── index.js        # CommonJS 格式 (~72KB minified)
├── index.mjs       # ESM 格式 (~31KB minified)
├── index.d.ts      # TypeScript 类型声明
├── cli.js          # CLI 入口
├── cli.mjs         # CLI ESM 入口
└── styles/
    └── editor.css  # 编辑器样式
```

### 🐳 Docker 部署

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY dist/ ./dist/
RUN npm link
CMD ["mailforge", "serve", "/app/template.json"]
```

---

## 🤝 贡献指南

我们欢迎任何形式的贡献！请遵循以下流程：

### 📋 贡献步骤

1. **Fork** 本仓库
2. 创建特性分支：`git checkout -b feature/my-new-feature`
3. 提交更改：`git commit -m 'feat: add some feature'`
4. 推送分支：`git push origin feature/my-new-feature`
5. 提交 **Pull Request**

### 📝 提交规范

我们使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

| 类型 | 说明 |
|------|------|
| `feat` | 新功能 |
| `fix` | 修复 Bug |
| `docs` | 文档更新 |
| `style` | 代码格式（不影响功能） |
| `refactor` | 重构 |
| `test` | 测试相关 |
| `chore` | 构建 / 工具链 |

### 🧪 测试

```bash
# 运行所有测试
npm test

# 监听模式
npm run test:watch
```

### 📜 行为准则

- 尊重所有贡献者
- 保持代码整洁、有注释
- 确保所有测试通过后再提交 PR
- 新功能需附带相应测试

---

## 📄 开源协议

本项目基于 [MIT License](https://opensource.org/licenses/MIT) 开源。

```
MIT License

Copyright (c) 2024 MailForge Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<h1 align="center" id="繁體中文">🇭🇰 繁體中文</h1>

## 🎉 專案介紹

<p align="center">
  <b>MailForge</b> 是一款輕量級、零依賴的開源拖曳式郵件範本編輯器引擎。<br/>
  基於純 TypeScript 建構，採用 Web Components 標準，可與任意前端框架無縫整合。
</p>

### 🌟 為什麼選擇 MailForge？

| 特性 | 說明 |
|------|------|
| 🔬 **零依賴核心** | 純 TypeScript 編寫，無任何執行期依賴 |
| 🧩 **框架無關** | Web Component 編輯器，相容 React / Vue / Angular / 原生 JS |
| 📐 **12 種積木塊** | 文字、圖片、按鈕、分隔線、間距、多欄、社群連結、Hero、頁首、頁尾、影片、自訂 HTML |
| 🎨 **9 套預設範本** | 歡迎郵件、限時促銷、電子報、訂單確認、OTP、密碼重設、活動邀請、帳號刪除、付款收據 |
| 📤 **3 種匯出格式** | HTML（相容 Outlook/Gmail/Apple Mail）、JSON、MJML |
| 🔄 **撤銷/重做** | 支援 50 步歷史記錄 |
| ✅ **範本校驗** | 內建校驗引擎，確保範本合規 |
| 🏷️ **合併標籤** | 支援 `{{variable}}` 語法 |
| 🛠️ **CLI 工具** | 建構、匯出、校驗、預覽一條龍 |
| 🧪 **41 項測試** | 全部通過，品質有保障 |
| 🌓 **主題切換** | 深色/淺色主題自由切換 |
| 📱 **響應式設計** | 完美適配各種螢幕尺寸 |
| 🛡️ **XSS 防護** | 內建 HTML 淨化，安全無憂 |

---

## ✨ 核心特性

### 📦 12 種積木塊類型

| 序號 | 積木塊 | 說明 |
|:----:|--------|------|
| 1 | 📝 **文字塊** | 富文本編輯，支援行內樣式 |
| 2 | 🖼️ **圖片塊** | 響應式圖片，支援連結 |
| 3 | 🔘 **按鈕塊** | 填充/描邊/圓角樣式，多種尺寸 |
| 4 | ➖ **分隔線塊** | 自訂粗細、顏色、樣式 |
| 5 | ↕️ **間距塊** | 可調節高度 |
| 6 | 📐 **多欄塊** | 多欄佈局 |
| 7 | 🔗 **社群連結塊** | Facebook、Twitter、LinkedIn、Instagram、YouTube、GitHub |
| 8 | 🎯 **Hero 橫幅塊** | 全寬 Hero 區域，帶 CTA 按鈕 |
| 9 | 📋 **頁首塊** | Logo、標題、導航 |
| 10 | 📎 **頁尾塊** | 公司資訊、退訂連結 |
| 11 | 🎬 **影片塊** | 影片縮圖，帶播放按鈕 |
| 12 | 💻 **自訂 HTML 塊** | 任意 HTML 內容 |

### 🎨 9 套預設範本

| 範本名稱 | 適用場景 |
|----------|----------|
| `welcome` | 使用者註冊歡迎郵件 |
| `flash-sale` | 限時促銷活動 |
| `newsletter` | 電子報 / 週報 |
| `order-confirmation` | 訂單確認通知 |
| `otp` | 一次性驗證碼 |
| `password-reset` | 密碼重設 |
| `event-invitation` | 活動邀請函 |
| `account-deletion` | 帳號刪除確認 |
| `payment-receipt` | 付款收據 |

---

## 🚀 快速開始

### 📥 安裝

```bash
npm install mailforge
```

### 🛠️ CLI 使用

```bash
# 從預設範本建立
npx mailforge preset welcome -o my-email.json

# 建構 HTML
npx mailforge build my-email.json -o output.html

# 匯出為 MJML
npx mailforge export my-email.json -f mjml -o output.mjml

# 校驗範本
npx mailforge validate my-email.json

# 啟動預覽伺服器
npx mailforge serve my-email.json

# 查看所有預設範本
npx mailforge presets
```

### 💻 SDK 整合

```typescript
import { TemplateEngine, generateEmailHTML, MailForgeEditor } from 'mailforge';

// 建立引擎實例
const engine = new TemplateEngine();

// 新增積木塊
engine.addBlock('hero');
engine.addBlock('text');
engine.addBlock('button');

// 匯出 HTML
const html = generateEmailHTML(engine.getTemplate());

// 使用 Web Component 編輯器
// <mailforge-editor></mailforge-editor>
```

---

## 📖 詳細使用指南

### 🔧 CLI 完整命令參考

| 命令 | 說明 | 範例 |
|------|------|------|
| `mailforge preset <name>` | 從預設建立範本 | `npx mailforge preset newsletter -o news.json` |
| `mailforge build <file>` | 建構為 HTML | `npx mailforge build template.json -o email.html` |
| `mailforge export <file>` | 匯出為指定格式 | `npx mailforge export template.json -f mjml -o email.mjml` |
| `mailforge validate <file>` | 校驗範本 | `npx mailforge validate template.json` |
| `mailforge serve <file>` | 啟動預覽伺服器 | `npx mailforge serve template.json` |
| `mailforge presets` | 列出所有預設範本 | `npx mailforge presets` |

### 🧩 SDK API 參考

```typescript
import {
  TemplateEngine,       // 範本引擎核心類別
  generateEmailHTML,    // 產生郵件 HTML
  MailForgeEditor,      // Web Component 編輯器
  validateTemplate,     // 範本校驗
  exportToMJML,         // 匯出為 MJML
  exportToJSON,         // 匯出為 JSON
} from 'mailforge';
```

#### TemplateEngine 核心 API

```typescript
const engine = new TemplateEngine();

// 新增積木塊
engine.addBlock('hero', { title: '歡迎', subtitle: '感謝註冊' });
engine.addBlock('text', { content: '您的驗證碼是 {{otp_code}}' });
engine.addBlock('button', { text: '立即驗證', url: 'https://example.com' });

// 撤銷 / 重做
engine.undo();
engine.redo();

// 取得範本資料
const template = engine.getTemplate();

// 匯出
const html = generateEmailHTML(template);
const mjml = exportToMJML(template);
const json = exportToJSON(template);

// 校驗
const result = validateTemplate(template);
```

#### Web Component 編輯器

```html
<!-- 引入樣式 -->
<link rel="stylesheet" href="node_modules/mailforge/dist/styles/editor.css">

<!-- 使用編輯器元件 -->
<mailforge-editor
  theme="light"
  locale="zh-TW"
  template-url="./my-template.json"
></mailforge-editor>
```

### 🏷️ 合併標籤

MailForge 支援在文字塊中使用 `{{variable}}` 語法的合併標籤：

```typescript
engine.addBlock('text', {
  content: '親愛的 {{user_name}}，您的訂單 {{order_id}} 已確認。'
});
```

支援的內建變數：

| 變數 | 說明 |
|------|------|
| `{{user_name}}` | 使用者名稱 |
| `{{user_email}}` | 使用者信箱 |
| `{{otp_code}}` | 驗證碼 |
| `{{order_id}}` | 訂單編號 |
| `{{company_name}}` | 公司名稱 |
| `{{unsubscribe_url}}` | 退訂連結 |

### 🛡️ XSS 防護

MailForge 內建 HTML 淨化機制，自動過濾危險標籤和屬性：

- 自動移除 `<script>`、`<iframe>`、`<object>` 等危險標籤
- 過濾 `onclick`、`onerror` 等事件屬性
- 保留安全的郵件相容樣式

---

## 💡 設計思路與迭代規劃

### 🎯 設計理念

1. **零依賴哲學** — 核心引擎不依賴任何第三方函式庫，確保極致輕量和可控性
2. **框架無關** — 基於 Web Components 標準，可在任何前端環境中使用
3. **郵件相容優先** — 產生的 HTML 相容主流郵件客戶端（Outlook、Gmail、Apple Mail）
4. **漸進增強** — 核心功能獨立可用，編輯器 UI 按需載入
5. **安全第一** — 內建 XSS 防護，保障郵件安全

### 📅 迭代規劃

- [x] v1.0.0 — 核心引擎 + 12 種積木塊 + CLI + 9 套預設
- [ ] v1.1.0 — 視覺化拖曳編輯器增強（即時預覽、快捷鍵）
- [ ] v1.2.0 — 自訂積木塊外掛系統
- [ ] v1.3.0 — 國際化（i18n）支援
- [ ] v2.0.0 — 協作編輯 + 版本管理

---

## 📦 打包與部署指南

### 🔨 本地建構

```bash
# 複製倉庫
git clone https://github.com/gitstq/MailForge.git
cd MailForge

# 安裝依賴
npm install

# 開發模式（監聽檔案變化）
npm run dev

# 生產建構
npm run build

# 執行測試
npm test

# 類型檢查
npm run lint
```

### 📤 發佈到 npm

```bash
# 登入 npm
npm login

# 建構並發佈
npm run build
npm publish
```

### 🌐 部署到 CDN

建構產物位於 `dist/` 目錄，可直接部署到任意 CDN：

```
dist/
├── index.js        # CommonJS 格式 (~72KB minified)
├── index.mjs       # ESM 格式 (~31KB minified)
├── index.d.ts      # TypeScript 類型宣告
├── cli.js          # CLI 入口
├── cli.mjs         # CLI ESM 入口
└── styles/
    └── editor.css  # 編輯器樣式
```

### 🐳 Docker 部署

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY dist/ ./dist/
RUN npm link
CMD ["mailforge", "serve", "/app/template.json"]
```

---

## 🤝 貢獻指南

我們歡迎任何形式的貢獻！請遵循以下流程：

### 📋 貢獻步驟

1. **Fork** 本倉庫
2. 建立特性分支：`git checkout -b feature/my-new-feature`
3. 提交變更：`git commit -m 'feat: add some feature'`
4. 推送分支：`git push origin feature/my-new-feature`
5. 提交 **Pull Request**

### 📝 提交規範

我們使用 [Conventional Commits](https://www.conventionalcommits.org/) 規範：

| 類型 | 說明 |
|------|------|
| `feat` | 新功能 |
| `fix` | 修復 Bug |
| `docs` | 文件更新 |
| `style` | 程式碼格式（不影響功能） |
| `refactor` | 重構 |
| `test` | 測試相關 |
| `chore` | 建構 / 工具鏈 |

### 🧪 測試

```bash
# 執行所有測試
npm test

# 監聽模式
npm run test:watch
```

### 📜 行為準則

- 尊重所有貢獻者
- 保持程式碼整潔、有註解
- 確保所有測試通過後再提交 PR
- 新功能需附帶相應測試

---

## 📄 開源協議

本專案基於 [MIT License](https://opensource.org/licenses/MIT) 開源。

```
MIT License

Copyright (c) 2024 MailForge Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<h1 align="center" id="english">🇺🇸 English</h1>

## 🎉 Project Introduction

<p align="center">
  <b>MailForge</b> is a lightweight, zero-dependency open-source drag-and-drop email template editor engine.<br/>
  Built with pure TypeScript and Web Components, it integrates seamlessly with any frontend framework.
</p>

### 🌟 Why MailForge?

| Feature | Description |
|---------|-------------|
| 🔬 **Zero-Dependency Core** | Written in pure TypeScript with zero runtime dependencies |
| 🧩 **Framework-Agnostic** | Web Component editor, compatible with React / Vue / Angular / Vanilla JS |
| 📐 **12 Block Types** | Text, Image, Button, Divider, Spacer, Columns, Social Links, Hero, Header, Footer, Video, Custom HTML |
| 🎨 **9 Preset Templates** | Welcome, Flash Sale, Newsletter, Order Confirmation, OTP, Password Reset, Event Invitation, Account Deletion, Payment Receipt |
| 📤 **3 Export Formats** | HTML (compatible with Outlook/Gmail/Apple Mail), JSON, MJML |
| 🔄 **Undo/Redo** | 50-step history support |
| ✅ **Template Validation** | Built-in validation engine for template compliance |
| 🏷️ **Merge Tags** | `{{variable}}` syntax support |
| 🛠️ **CLI Tool** | Build, export, validate, and preview in one workflow |
| 🧪 **41 Unit Tests** | All passing with comprehensive coverage |
| 🌓 **Theme Support** | Dark/light theme toggle |
| 📱 **Responsive Design** | Perfectly adapts to all screen sizes |
| 🛡️ **XSS Prevention** | Built-in HTML sanitization for security |

---

## ✨ Core Features

### 📦 12 Block Types

| # | Block | Description |
|:-:|-------|-------------|
| 1 | 📝 **Text Block** | Rich text editing with inline styles |
| 2 | 🖼️ **Image Block** | Responsive images with links |
| 3 | 🔘 **Button Block** | Filled/outlined/rounded variants, multiple sizes |
| 4 | ➖ **Divider Block** | Customizable thickness, color, style |
| 5 | ↕️ **Spacer Block** | Adjustable height |
| 6 | 📐 **Columns Block** | Multi-column layouts |
| 7 | 🔗 **Social Links Block** | Facebook, Twitter, LinkedIn, Instagram, YouTube, GitHub |
| 8 | 🎯 **Hero Banner Block** | Full-width hero with CTA |
| 9 | 📋 **Header Block** | Logo, title, navigation |
| 10 | 📎 **Footer Block** | Company info, unsubscribe link |
| 11 | 🎬 **Video Block** | Video thumbnails with play buttons |
| 12 | 💻 **Custom HTML Block** | Arbitrary HTML content |

### 🎨 9 Preset Templates

| Template | Use Case |
|----------|----------|
| `welcome` | User registration welcome email |
| `flash-sale` | Flash sale promotions |
| `newsletter` | Newsletter / weekly digest |
| `order-confirmation` | Order confirmation notification |
| `otp` | One-time password |
| `password-reset` | Password reset |
| `event-invitation` | Event invitation |
| `account-deletion` | Account deletion confirmation |
| `payment-receipt` | Payment receipt |

---

## 🚀 Quick Start

### 📥 Installation

```bash
npm install mailforge
```

### 🛠️ CLI Usage

```bash
# Create from preset template
npx mailforge preset welcome -o my-email.json

# Build to HTML
npx mailforge build my-email.json -o output.html

# Export to MJML
npx mailforge export my-email.json -f mjml -o output.mjml

# Validate template
npx mailforge validate my-email.json

# Start preview server
npx mailforge serve my-email.json

# List all presets
npx mailforge presets
```

### 💻 SDK Integration

```typescript
import { TemplateEngine, generateEmailHTML, MailForgeEditor } from 'mailforge';

// Create engine instance
const engine = new TemplateEngine();

// Add blocks
engine.addBlock('hero');
engine.addBlock('text');
engine.addBlock('button');

// Export HTML
const html = generateEmailHTML(engine.getTemplate());

// Use Web Component editor
// <mailforge-editor></mailforge-editor>
```

---

## 📖 Detailed Usage Guide

### 🔧 CLI Command Reference

| Command | Description | Example |
|---------|-------------|---------|
| `mailforge preset <name>` | Create template from preset | `npx mailforge preset newsletter -o news.json` |
| `mailforge build <file>` | Build to HTML | `npx mailforge build template.json -o email.html` |
| `mailforge export <file>` | Export to specified format | `npx mailforge export template.json -f mjml -o email.mjml` |
| `mailforge validate <file>` | Validate template | `npx mailforge validate template.json` |
| `mailforge serve <file>` | Start preview server | `npx mailforge serve template.json` |
| `mailforge presets` | List all preset templates | `npx mailforge presets` |

### 🧩 SDK API Reference

```typescript
import {
  TemplateEngine,       // Core template engine class
  generateEmailHTML,    // Generate email HTML
  MailForgeEditor,      // Web Component editor
  validateTemplate,     // Template validation
  exportToMJML,         // Export to MJML
  exportToJSON,         // Export to JSON
} from 'mailforge';
```

#### TemplateEngine Core API

```typescript
const engine = new TemplateEngine();

// Add blocks
engine.addBlock('hero', { title: 'Welcome', subtitle: 'Thanks for signing up' });
engine.addBlock('text', { content: 'Your verification code is {{otp_code}}' });
engine.addBlock('button', { text: 'Verify Now', url: 'https://example.com' });

// Undo / Redo
engine.undo();
engine.redo();

// Get template data
const template = engine.getTemplate();

// Export
const html = generateEmailHTML(template);
const mjml = exportToMJML(template);
const json = exportToJSON(template);

// Validate
const result = validateTemplate(template);
```

#### Web Component Editor

```html
<!-- Import styles -->
<link rel="stylesheet" href="node_modules/mailforge/dist/styles/editor.css">

<!-- Use editor component -->
<mailforge-editor
  theme="light"
  locale="en"
  template-url="./my-template.json"
></mailforge-editor>
```

### 🏷️ Merge Tags

MailForge supports `{{variable}}` merge tag syntax in text blocks:

```typescript
engine.addBlock('text', {
  content: 'Dear {{user_name}}, your order {{order_id}} has been confirmed.'
});
```

Built-in variables:

| Variable | Description |
|----------|-------------|
| `{{user_name}}` | User name |
| `{{user_email}}` | User email |
| `{{otp_code}}` | Verification code |
| `{{order_id}}` | Order ID |
| `{{company_name}}` | Company name |
| `{{unsubscribe_url}}` | Unsubscribe link |

### 🛡️ XSS Prevention

MailForge includes a built-in HTML sanitization mechanism that automatically filters dangerous tags and attributes:

- Automatically removes `<script>`, `<iframe>`, `<object>` and other dangerous tags
- Filters event attributes like `onclick`, `onerror`
- Preserves safe email-compatible styles

---

## 💡 Design Philosophy & Roadmap

### 🎯 Design Principles

1. **Zero-Dependency Philosophy** — The core engine has no third-party dependencies, ensuring maximum lightweight and controllability
2. **Framework-Agnostic** — Based on the Web Components standard, usable in any frontend environment
3. **Email Compatibility First** — Generated HTML is compatible with major email clients (Outlook, Gmail, Apple Mail)
4. **Progressive Enhancement** — Core functionality works standalone; editor UI loaded on demand
5. **Security First** — Built-in XSS prevention ensures email safety

### 📅 Roadmap

- [x] v1.0.0 — Core engine + 12 block types + CLI + 9 presets
- [ ] v1.1.0 — Visual drag-and-drop editor enhancements (live preview, keyboard shortcuts)
- [ ] v1.2.0 — Custom block plugin system
- [ ] v1.3.0 — Internationalization (i18n) support
- [ ] v2.0.0 — Collaborative editing + version management

---

## 📦 Build & Deploy Guide

### 🔨 Local Build

```bash
# Clone the repository
git clone https://github.com/gitstq/MailForge.git
cd MailForge

# Install dependencies
npm install

# Development mode (watch for changes)
npm run dev

# Production build
npm run build

# Run tests
npm test

# Type checking
npm run lint
```

### 📤 Publish to npm

```bash
# Login to npm
npm login

# Build and publish
npm run build
npm publish
```

### 🌐 Deploy to CDN

Build artifacts are located in the `dist/` directory and can be deployed to any CDN:

```
dist/
├── index.js        # CommonJS format (~72KB minified)
├── index.mjs       # ESM format (~31KB minified)
├── index.d.ts      # TypeScript type declarations
├── cli.js          # CLI entry point
├── cli.mjs         # CLI ESM entry point
└── styles/
    └── editor.css  # Editor styles
```

### 🐳 Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY dist/ ./dist/
RUN npm link
CMD ["mailforge", "serve", "/app/template.json"]
```

---

## 🤝 Contributing Guide

We welcome contributions of all forms! Please follow this workflow:

### 📋 Contribution Steps

1. **Fork** this repository
2. Create a feature branch: `git checkout -b feature/my-new-feature`
3. Commit your changes: `git commit -m 'feat: add some feature'`
4. Push the branch: `git push origin feature/my-new-feature`
5. Submit a **Pull Request**

### 📝 Commit Convention

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation update |
| `style` | Code formatting (no functional change) |
| `refactor` | Code refactoring |
| `test` | Test-related |
| `chore` | Build / tooling |

### 🧪 Testing

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch
```

### 📜 Code of Conduct

- Respect all contributors
- Keep code clean and well-commented
- Ensure all tests pass before submitting a PR
- New features must include corresponding tests

---

## 📄 License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).

```
MIT License

Copyright (c) 2024 MailForge Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/gitstq/MailForge">MailForge Contributors</a>
</p>
