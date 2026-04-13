# Lucky Wheel 每日幸運轉盤

互動式每日幸運轉盤，六格獎項（四個獎品、兩個現金），每天限轉一次，結果儲存於瀏覽器本地端，無需後端或帳號。

## 功能

- **幸運轉盤**：六格 SVG 轉盤，轉盤中央設有啟動按鈕，點擊後播放 3 秒緩速旋轉動畫
- **結果彈窗**：動畫結束後彈出獎項名稱、說明與類型（現金 / 實物）
- **每日一次限制**：當日已轉動後按鈕停用，顯示今日獲得獎項與倒數至隔日可再轉動的時間
- **跨日自動重置**：以本地裝置午夜 00:00 為重置時間，隔日可再次轉動

### 獎項設定

| 格次 | 獎項 | 類型 |
|------|------|------|
| 1 | 精美餐具組 | 實物 |
| 2 | 現金 50 元 | 現金 |
| 3 | 保溫杯 | 實物 |
| 4 | 精裝書籍 | 實物 |
| 5 | 現金 100 元 | 現金 |
| 6 | 手工皂禮盒組 | 實物 |

## 技術架構

```
src/
├── app/
│   ├── page.tsx          # Server component（dynamic ssr:false 入口）
│   ├── HomeClient.tsx    # 主頁面 Client component
│   └── layout.tsx        # 全域 Layout
├── components/
│   ├── WheelSpinner.tsx  # SVG 轉盤 + 旋轉動畫
│   ├── SpinButton.tsx    # 轉盤中央啟動按鈕
│   ├── ResultModal.tsx   # 結果彈窗（shadcn/ui Dialog）
│   ├── AlreadySpunBanner.tsx  # 已轉動提示 + 倒數計時
│   └── ui/               # shadcn/ui 基礎元件
├── lib/
│   ├── spin-logic.ts     # 隨機結果計算（含旋轉角度）
│   ├── spin-storage.ts   # localStorage 存取（含 try-catch 與 v1 版本前綴）
│   └── wheel-config.ts   # 六格獎項靜態設定
└── types/
    └── wheel.ts          # WheelSegment、SpinStatus 等型別定義

tests/
└── unit/
    ├── spin-logic.test.ts
    ├── spin-storage.test.ts
    └── WheelSpinner.test.tsx
```

| 技術 | 版本 | 用途 |
|------|------|------|
| Next.js | 14 (App Router) | 框架 |
| TypeScript | 5.x | 型別安全 |
| TailwindCSS | 3.x | 樣式 |
| shadcn/ui | — | Dialog、Button 元件 |
| Radix UI | 1.x | 無障礙互動原語 |
| Vitest | 1.x | 單元測試 |
| @testing-library/react | 15.x | 元件測試 |

## 開始使用

```bash
# 安裝相依套件
npm install

# 啟動開發伺服器（http://localhost:3000）
npm run dev
```

## 指令

```bash
npm run dev           # 啟動開發伺服器
npm run build         # 生產版本建置
npm run start         # 啟動生產伺服器
npm run lint          # ESLint 檢查
npm run test          # 執行單元測試
npm run test:watch    # 監視模式測試
npm run test:coverage # 測試覆蓋率報告
```

## 資料儲存

轉動紀錄儲存於瀏覽器 `localStorage`，格式如下：

| Key | 說明 |
|-----|------|
| `lucky-wheel:v1:last-spin-date` | 最後轉動日期（YYYY-MM-DD） |
| `lucky-wheel:v1:last-spin-result` | 最後轉動結果的 segment id |

所有存取皆包含 `try-catch`，在 private browsing 或儲存空間不足時靜默忽略。
