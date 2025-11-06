# Angular 管理後台

使用 Angular 20+ 建立的管理介面，包含登入功能和 Playwright E2E 測試。

## 功能特色

- 登入功能（基於 LocalStorage 的簡單認證）
- 管理後台 Dashboard
- 路由守衛保護
- Playwright E2E 測試

## 技術棧

- Angular 20.3+
- TypeScript
- SCSS
- Playwright（E2E 測試）

## 安裝

```bash
npm install
```

## 開發伺服器

```bash
npm start
```

打開瀏覽器訪問 `http://localhost:4200/`

## 測試帳號

- 帳號：`admin`
- 密碼：`admin123`

## 執行 E2E 測試

本專案使用 [Playwright](https://playwright.dev/) 進行端對端測試。

### 運行測試

```bash
# 運行所有測試（Chromium 和 Firefox，Headless 模式）
npm run e2e

# 以 UI 模式運行測試（互動式介面）
npm run e2e:ui

# 以瀏覽器可見模式運行測試
npm run e2e:headed

# 只運行特定瀏覽器的測試
npx playwright test --project=chromium
npx playwright test --project=firefox
```

### 查看測試報告

測試完成後，使用以下命令查看 HTML 報告：

```bash
npm run e2e:report
```

### 測試功能特色

Playwright 配置包含以下功能：

- **多瀏覽器測試**：測試會同時在 Chromium 和 Firefox 上執行
- **自動截圖**：測試失敗時自動捕獲頁面截圖
- **影片錄製**：失敗的測試會保留完整影片記錄
- **追蹤檔案**：測試失敗時保存完整的測試追蹤（包含 DOM 快照、網路請求和控制台日誌）
- **平行執行**：測試平行運行以提升執行速度

### 測試配置

測試配置位於 `playwright.config.ts`，設定包含：

- **Base URL**：`http://localhost:4200`
- **自動啟動開發伺服器**：運行測試時會自動啟動 Angular 開發伺服器
- **測試目錄**：`./e2e`
- **支援瀏覽器**：Chromium 和 Firefox

更多資訊請參考 [Playwright 官方文件](https://playwright.dev/)。

## 專案結構

```
admin-portal/
├── src/
│   ├── app/
│   │   ├── login/           # 登入組件
│   │   ├── dashboard/       # 管理介面組件
│   │   ├── services/        # 服務（認證服務）
│   │   ├── guards/          # 路由守衛
│   │   └── ...
│   └── ...
├── e2e/                     # Playwright E2E 測試
│   ├── login.spec.ts       # 登入測試
│   └── dashboard.spec.ts   # Dashboard 測試
└── playwright.config.ts     # Playwright 配置
```

## 測試涵蓋範圍

### 登入功能測試 (`login.spec.ts`)
- 顯示登入頁面
- 顯示測試帳號提示
- 錯誤帳號密碼驗證
- 成功登入並導航
- 表單驗證

### Dashboard 測試 (`dashboard.spec.ts`)
- 顯示 Dashboard 內容
- 顯示統計卡片
- 顯示最近活動
- 登出功能
- 未授權訪問重定向
