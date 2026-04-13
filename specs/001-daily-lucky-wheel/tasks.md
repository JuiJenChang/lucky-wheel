---
description: "每日幸運轉盤功能實作任務清單"
---

# 任務：每日幸運轉盤

**輸入**：設計文件來自 `/specs/001-daily-lucky-wheel/`
**前置條件**：plan.md（必要）、spec.md（必要）、research.md、data-model.md、contracts/ui-components.md

**測試**：依照憲法「測試驅動開發（強制執行）」原則，測試任務排在實作任務之前，
每個測試任務 MUST 先確認測試失敗（紅燈），再進行實作。

**組織方式**：任務依使用者故事分組，以支援每個故事的獨立實作與測試。

## 格式：`[ID] [P?] [Story] 描述`

- **[P]**：可平行執行（不同檔案，無依賴關係）
- **[Story]**：所屬使用者故事（US1、US2）
- 描述中包含確切的檔案路徑

## 路徑慣例

- 單一專案：`src/`、`tests/` 在儲存庫根目錄

---

## Phase 1：專案初始化

**目的**：建立 Next.js 14 專案骨架與開發工具設定

- [x] T001 使用 `create-next-app` 建立 Next.js 14 TypeScript 專案（目錄：儲存庫根目錄）
- [x] T002 安裝並設定 TailwindCSS 3（更新 `tailwind.config.ts` 與 `src/app/globals.css`）
- [x] T003 [P] 安裝並初始化 shadcn/ui（執行 `npx shadcn-ui@latest init`，選擇 Default 風格）
- [x] T004 [P] 安裝 Vitest、jsdom、@testing-library/react、@testing-library/jest-dom
- [x] T005 建立 `vitest.config.ts`（environment: jsdom、globals: true、path alias `@` → `./src`）
- [x] T006 建立 `tests/setup.ts`（匯入 `@testing-library/jest-dom`）
- [x] T007 新增 `package.json` 測試指令：`test`、`test:watch`、`test:coverage`

---

## Phase 2：基礎建設（所有使用者故事的前置需求）

**目的**：建立核心型別定義與共用設定，所有使用者故事均依賴此 Phase

**⚠️ 重要**：所有使用者故事的工作必須等待此 Phase 完成後才能開始

- [x] T008 建立 `src/types/wheel.ts`（定義 `WheelSegment`、`SpinRecord`、`SpinState`、`SpinStatus` 型別）
- [x] T009 [P] 建立 `src/lib/wheel-config.ts`（六格獎項靜態設定：獎品 A/B/C/D、現金 50/100）
- [x] T010 [P] 更新 `src/app/layout.tsx`（設定繁體中文 `lang="zh-TW"`、匯入 TailwindCSS 全域樣式）
- [x] T011 建立 `src/app/globals.css`（TailwindCSS `@tailwind` 指令 + 轉盤旋轉動畫 `@keyframes`）

**Checkpoint**：基礎建設完成，使用者故事實作可以開始

---

## Phase 3：使用者故事 1 — 首次轉動幸運轉盤（優先順序：P1）🎯 MVP

**目標**：完成轉盤渲染、旋轉動畫與結果顯示的完整流程

**獨立測試**：進入頁面，點擊中央按鈕，可見轉盤旋轉動畫，動畫結束後顯示結果彈窗

### 使用者故事 1 的測試（TDD 強制執行）⚠️

> **注意：先撰寫以下測試，確認測試失敗（紅燈），再進行實作**

- [x] T012 [P] [US1] 撰寫 `tests/unit/spin-logic.test.ts`（測試隨機結果必落在六格之一、旋轉角度範圍正確、測試失敗確認）
- [x] T013 [P] [US1] 撰寫 `tests/unit/WheelSpinner.test.tsx`（測試元件渲染六個扇形、按鈕在中央、測試失敗確認）

### 使用者故事 1 的實作

- [x] T014 [P] [US1] 實作 `src/lib/spin-logic.ts`（`calculateSpinResult(segments)`：隨機選取扇形 + 計算旋轉總角度）
- [x] T015 [P] [US1] 實作 `src/components/SpinButton.tsx`（圓形按鈕，接受 `onClick`、`disabled`、`label` props）
- [x] T016 [US1] 實作 `src/components/WheelSpinner.tsx`（SVG 六扇形轉盤 + CSS transition 3 秒旋轉動畫 + 固定指針）
- [x] T017 [US1] 實作 `src/components/ResultModal.tsx`（使用 shadcn/ui Dialog，顯示獎項名稱與說明）
- [x] T018 [US1] 建立 `src/app/page.tsx`（整合 WheelSpinner + ResultModal，實作基本轉動流程，此階段不含每日限制）
- [x] T019 [US1] 確認 T012、T013 的測試全數通過（綠燈）
- [ ] T020 [US1] 手動驗收：啟動 `npm run dev`，依照 `quickstart.md` 使用者故事 1 清單逐項驗證

**Checkpoint**：使用者故事 1 完整可運作且可獨立測試 — MVP 完成！

---

## Phase 4：使用者故事 2 — 每日一次限制（優先順序：P2）

**目標**：新增 localStorage 每日限制機制，阻止當日第二次轉動

**獨立測試**：轉動後關閉彈窗，按鈕變為禁用，重整頁面仍維持禁用狀態；
手動修改 localStorage 日期為昨日後，按鈕恢復可用

### 使用者故事 2 的測試（TDD 強制執行）⚠️

> **注意：先撰寫以下測試，確認測試失敗（紅燈），再進行實作**

- [x] T021 [P] [US2] 撰寫 `tests/unit/spin-storage.test.ts`（測試今日已轉動 → 回傳 true、隔日 → 回傳 false、localStorage 讀寫正確、測試失敗確認）

### 使用者故事 2 的實作

- [x] T022 [US2] 實作 `src/lib/spin-storage.ts`（`hasSpunToday()`、`recordSpin(segmentId)`、`getTodaySpinResult()`、`getNextSpinTime()`）
- [x] T023 [US2] 實作 `src/components/AlreadySpunBanner.tsx`（顯示今日已獲獎項 + 距下次可轉動時間）
- [x] T024 [US2] 更新 `src/app/page.tsx`（整合 spin-storage：頁面載入時判斷是否已轉動、轉動後記錄、渲染 AlreadySpunBanner）
- [x] T025 [US2] 確認 T021 的測試全數通過（綠燈）
- [ ] T026 [US2] 手動驗收：依照 `quickstart.md` 使用者故事 2 清單逐項驗證

**Checkpoint**：使用者故事 1 與 2 均可獨立運作

---

## Phase 5：收尾與跨功能關注點

**目的**：確保整體品質符合憲法規範

- [x] T027 [P] 執行 `npx tsc --noEmit`，確認 TypeScript 嚴格模式零錯誤
- [x] T028 [P] 執行 `npm run test:coverage`，確認 `src/lib/` 核心邏輯覆蓋率 100%
- [x] T029 執行 `npm run build`，確認生產版本建置成功（零警告）
- [ ] T030 執行 `quickstart.md` 完整驗收清單（全部 checkbox 打勾）

---

## 依賴關係與執行順序

### Phase 依賴

- **Phase 1（初始化）**：無依賴，立即開始
- **Phase 2（基礎建設）**：依賴 Phase 1 完成 — 阻塞所有使用者故事
- **Phase 3（US1）**：依賴 Phase 2 完成 — 此為 MVP
- **Phase 4（US2）**：依賴 Phase 2 完成（可在 Phase 3 進行中並行，但 US1 的 page.tsx 整合需先完成 T018）
- **Phase 5（收尾）**：依賴所有使用者故事完成

### 使用者故事依賴

- **US1（P1）**：Phase 2 完成後即可開始，無其他依賴
- **US2（P2）**：Phase 2 完成後即可開始；`src/app/page.tsx` 整合（T024）依賴 T018（US1 的 page.tsx）

### 每個使用者故事內部順序

- 測試 MUST 先撰寫並確認失敗（紅燈）
- 元件 props 定義（SpinButton）早於使用它的元件（WheelSpinner）
- lib 函式早於使用它的元件
- 元件早於 page.tsx 整合
- 測試通過（綠燈）後才算故事完成

### 平行執行機會

- Phase 1 中標記 [P] 的任務（T003、T004）可並行
- Phase 2 中標記 [P] 的任務（T009、T010）可並行
- Phase 3 中標記 [P] 的測試（T012、T013）可並行撰寫
- Phase 3 中標記 [P] 的實作（T014、T015）可並行

---

## 平行執行範例：使用者故事 1

```bash
# 並行撰寫測試（確認失敗）：
Task: "撰寫 tests/unit/spin-logic.test.ts"
Task: "撰寫 tests/unit/WheelSpinner.test.tsx"

# 並行實作邏輯與按鈕元件：
Task: "實作 src/lib/spin-logic.ts"
Task: "實作 src/components/SpinButton.tsx"

# 依序完成：WheelSpinner → ResultModal → page.tsx 整合
```

---

## 實作策略

### MVP 優先（僅使用者故事 1）

1. 完成 Phase 1：初始化
2. 完成 Phase 2：基礎建設（必要，阻塞所有故事）
3. 完成 Phase 3：使用者故事 1（含 TDD）
4. **停止並驗證**：依 quickstart.md 驗收 US1
5. 展示 MVP：可轉動的幸運轉盤

### 漸進式交付

1. Phase 1 + Phase 2 → 基礎就緒
2. Phase 3（US1）→ 獨立測試 → 展示（**MVP！**）
3. Phase 4（US2）→ 獨立測試 → 展示（每日限制加入）
4. Phase 5 → 品質驗收 → 完成

---

## 備注

- [P] 任務 = 不同檔案，無依賴關係
- [Story] 標籤對應規格中的使用者故事
- 每個使用者故事 MUST 可獨立完成並測試
- **TDD 強制**：測試必須在實作前撰寫並確認失敗
- 每個任務或邏輯群組完成後提交
- 在每個 Checkpoint 停下來獨立驗證故事
- 避免：模糊任務、同一檔案衝突、跨故事依賴破壞獨立性
