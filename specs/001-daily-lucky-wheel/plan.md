# 實作計畫：每日幸運轉盤

**分支**：`001-daily-lucky-wheel` | **日期**：2026-04-13 | **規格**：[spec.md](./spec.md)
**輸入**：功能規格來自 `/specs/001-daily-lucky-wheel/spec.md`

## 摘要

建立一個純前端的每日幸運轉盤網頁應用程式。轉盤包含六個扇形區塊（四個獎品、兩個現金），
中央有啟動按鈕，點擊後播放旋轉動畫並顯示結果。每日限制一次轉動，
使用瀏覽器 localStorage 記錄使用紀錄，無需後端服務。

## Technical Context

**Language/Version**: TypeScript 5.x
**Primary Dependencies**: Next.js 14（App Router）、shadcn/ui、TailwindCSS 3、Vitest 1.x、@testing-library/react
**Storage**: 瀏覽器 localStorage（無後端）
**Testing**: Vitest + @testing-library/react（單元測試）
**Target Platform**: 現代桌機與行動瀏覽器（Chrome、Firefox、Safari、Edge）
**Project Type**: Web 應用程式（單頁，純前端）
**Performance Goals**: 轉盤動畫 ≥ 60fps；首次載入 < 3 秒
**Constraints**: 純前端、離線可用、無帳號登入需求
**Scale/Scope**: 單一頁面，單一功能

## Constitution Check

*GATE：Phase 0 研究前必須通過。Phase 1 設計完成後重新檢查。*

- [x] **MVP 原則**：實作範圍僅限轉盤核心功能（轉動 + 每日限制），無額外功能
- [x] **TDD 原則**：測試任務（spin 邏輯、localStorage 限制判斷）排在對應實作任務之前
- [x] **禁止過度設計**：使用 localStorage 而非後端；無後台管理；無多語系；無歷史紀錄
- [x] **高品質標準**：TypeScript 強型別、Vitest 覆蓋核心邏輯、shadcn/ui 元件確保可及性
- [x] **繁體中文優先**：所有文件、注釋、UI 文字使用繁體中文

**Post-Phase 1 重新檢查**：

- [x] CSS SVG 動畫方案無過度工程（單一 `@keyframes` 旋轉，無外部動畫庫）
- [x] 元件結構最小：`WheelSpinner`、`SpinButton`（嵌入轉盤中央）、`ResultModal`

## Project Structure

### 文件（本功能）

```text
specs/001-daily-lucky-wheel/
├── plan.md              # 本文件
├── research.md          # Phase 0 輸出
├── data-model.md        # Phase 1 輸出
├── quickstart.md        # Phase 1 輸出
├── contracts/           # Phase 1 輸出
│   └── ui-components.md
└── tasks.md             # Phase 2 輸出（由 /speckit.tasks 產生）
```

### Source Code（儲存庫根目錄）

```text
src/
├── app/
│   ├── layout.tsx           # Next.js App Router 根 layout
│   ├── page.tsx             # 首頁（轉盤主頁面）
│   └── globals.css          # 全域樣式 + TailwindCSS 匯入
├── components/
│   ├── WheelSpinner.tsx     # 轉盤主元件（SVG + 動畫）
│   ├── SpinButton.tsx       # 中央啟動按鈕
│   └── ResultModal.tsx      # 結果顯示彈窗
├── lib/
│   ├── wheel-config.ts      # 六格獎項靜態設定
│   ├── spin-logic.ts        # 隨機結果計算邏輯
│   └── spin-storage.ts      # localStorage 每日限制管理
└── types/
    └── wheel.ts             # TypeScript 型別定義

tests/
└── unit/
    ├── spin-logic.test.ts   # 隨機結果邏輯測試
    └── spin-storage.test.ts # 每日限制邏輯測試
```

**結構決策**：選用 Next.js 單一專案結構（無後端）。
`src/app/` 採用 Next.js 14 App Router 慣例；
業務邏輯集中在 `src/lib/` 以利 Vitest 單元測試；
UI 元件放在 `src/components/`。

## Complexity Tracking

> **僅在憲法檢查有需要說明的違規時填寫**

（無違規，所有設計選擇均符合憲法原則）
