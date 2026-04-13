# 快速啟動指南：每日幸運轉盤

**日期**：2026-04-13

## 前置需求

- Node.js 18+
- npm 9+ 或 pnpm 8+

## 安裝步驟

```bash
# 1. 安裝依賴套件
npm install

# 2. 啟動開發伺服器
npm run dev

# 3. 開啟瀏覽器
open http://localhost:3000
```

## 執行測試

```bash
# 執行所有單元測試
npm run test

# 監視模式（開發時使用）
npm run test:watch

# 產生測試覆蓋率報告
npm run test:coverage
```

## 驗收檢驗清單

完成實作後，執行以下手動驗證：

### 使用者故事 1：首次轉動

- [ ] 進入 `http://localhost:3000`，可見六格轉盤
- [ ] 轉盤中央有啟動按鈕，文字顯示「轉動！」
- [ ] 點擊按鈕，轉盤旋轉動畫開始（至少 2 秒）
- [ ] 動畫結束，彈窗顯示獲得的獎項名稱與說明
- [ ] 動畫旋轉中，再次點擊按鈕無反應

### 使用者故事 2：每日一次限制

- [ ] 完成一次轉動後，按鈕顯示禁用狀態
- [ ] 頁面顯示「今日已轉過」提示訊息
- [ ] 重新整理頁面，按鈕仍為禁用狀態（localStorage 持久化）
- [ ] 手動將 localStorage 中 `lucky-wheel:last-spin-date` 改為昨日日期，重新整理後按鈕恢復可用

## 重置每日限制（開發用）

```javascript
// 在瀏覽器 console 執行：
localStorage.removeItem('lucky-wheel:last-spin-date')
localStorage.removeItem('lucky-wheel:last-spin-result')
// 重新整理頁面即可重置
```

## 專案結構說明

| 路徑 | 說明 |
|------|------|
| `src/app/page.tsx` | 首頁，整合所有元件 |
| `src/components/WheelSpinner.tsx` | 轉盤 SVG 元件 |
| `src/components/SpinButton.tsx` | 中央啟動按鈕 |
| `src/components/ResultModal.tsx` | 結果彈窗 |
| `src/lib/wheel-config.ts` | 六格獎項靜態設定 |
| `src/lib/spin-logic.ts` | 隨機結果計算 |
| `src/lib/spin-storage.ts` | localStorage 每日限制管理 |
| `tests/unit/` | Vitest 單元測試 |
