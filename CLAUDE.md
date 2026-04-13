# lucky-wheel 開發指引

Auto-generated from all feature plans. Last updated: 2026-04-13

## 使用中技術

- **框架**：Next.js 14（App Router）
- **語言**：TypeScript 5.x
- **樣式**：TailwindCSS 3 + shadcn/ui
- **測試**：Vitest 1.x + @testing-library/react
- **儲存**：瀏覽器 localStorage（無後端）

## 專案結構

```text
src/
├── app/          # Next.js App Router pages + layout
├── components/   # UI 元件（WheelSpinner, SpinButton, ResultModal）
├── lib/          # 業務邏輯（spin-logic, spin-storage, wheel-config）
└── types/        # TypeScript 型別定義

tests/
└── unit/         # Vitest 單元測試
```

## 指令

```bash
npm run dev       # 啟動開發伺服器（http://localhost:3000）
npm run build     # 生產版本建置
npm run test      # 執行單元測試
npm run test:watch    # 監視模式測試
npm run test:coverage # 測試覆蓋率報告
```

## 程式碼規範

- TypeScript：所有程式碼 MUST 有明確型別，不得使用 `any`
- 注釋與文件：MUST 使用繁體中文
- 元件：函式元件 + TypeScript interface 定義 props
- 測試：每個 `src/lib/` 函式 MUST 有對應 Vitest 測試

## 近期變更

- 001-daily-lucky-wheel：新增每日幸運轉盤核心功能

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
