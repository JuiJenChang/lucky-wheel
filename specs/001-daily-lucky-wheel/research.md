# 研究報告：每日幸運轉盤

**日期**：2026-04-13
**功能**：[spec.md](./spec.md)

## 技術決策

### 1. Next.js 與 Vite 的關係

**決策**：使用 Next.js 14（App Router）作為應用框架；Vitest（基於 Vite）作為測試執行器。
不在 Next.js 之外另外設置 Vite 開發伺服器。

**理由**：Next.js 14 自帶高效能的 Turbopack（或 webpack）開發伺服器，
與 Vite 並存會造成重複的建置配置。Vitest 可獨立於 Next.js 的建置流程之外運行，
透過 `vitest.config.ts` 設定即可。

**考慮過的替代方案**：
- 純 Vite + React（無 Next.js）：排除，因使用者明確指定 Next.js
- Vite 與 Next.js 並存：排除，架構複雜度過高（違反禁止過度設計原則）

---

### 2. 轉盤渲染技術：SVG vs Canvas vs CSS

**決策**：使用 SVG 渲染轉盤，CSS `transform: rotate()` 搭配 `transition` 實現旋轉動畫。

**理由**：
- SVG 扇形路徑可用數學公式精確計算，無需額外函式庫
- CSS transition 動畫由瀏覽器 GPU 加速，可達 60fps
- 比 Canvas API 程式碼更簡潔，比外部動畫庫（framer-motion、GSAP）更輕量
- 符合憲法「禁止過度設計」與「MVP 優先」原則

**考慮過的替代方案**：
- Canvas API：功能強大但對此用例過於複雜
- CSS conic-gradient + clip-path：純 CSS 方案，但文字旋轉定位較困難
- framer-motion：動畫庫功能豐富，但為此單一效果引入過重依賴

---

### 3. 每日限制儲存機制

**決策**：使用 `localStorage` 儲存最後轉動日期（ISO date string，`YYYY-MM-DD`）。

**理由**：
- 無需後端或帳號，完全離線可用
- Date string 比 timestamp 更易讀且足夠精確（日期層級判斷）
- 使用本地時鐘午夜重置，符合規格假設

**考慮過的替代方案**：
- sessionStorage：頁面關閉後失效，無法跨 session 記錄
- Cookie：對此用例過於複雜，且需考慮 SameSite 策略
- 後端 API：超出 MVP 範疇，違反規格假設

**localStorage key 設計**：
```
lucky-wheel:last-spin-date  →  "2026-04-13"
lucky-wheel:last-spin-result → "prize-a"
```

---

### 4. shadcn/ui 元件選用

**決策**：使用 shadcn/ui 的 `Dialog`（結果彈窗）與 `Button`（啟動按鈕）。
轉盤本體為自訂 SVG 元件（shadcn/ui 無現成轉盤元件）。

**理由**：
- Dialog 提供無障礙（a11y）的彈窗行為（focus trap、ESC 關閉、ARIA）
- Button 元件提供一致的互動樣式
- 轉盤需要自訂 SVG，無法直接套用 shadcn/ui 元件

---

### 5. 隨機結果演算法

**決策**：使用 `Math.random()` 均勻分配，六格各佔 60 度（360/6）。
旋轉角度 = 基礎隨機角度（2-5 圈）+ 目標扇形中心角度。

**理由**：
- `Math.random()` 對遊戲娛樂場景已足夠（非加密用途）
- 六等份均勻分配，實作最簡單
- 旋轉圈數（720°-1800°）加上緩速效果提供流暢的視覺體驗

**旋轉角度計算**：
```
selectedIndex = Math.floor(Math.random() * 6)
baseRotation = (2 + Math.random() * 3) * 360  // 720-1800度
targetAngle = selectedIndex * 60 + 30          // 扇形中心
totalRotation = baseRotation + targetAngle
```

---

### 6. Vitest 與 Next.js 整合

**決策**：在專案根目錄新增 `vitest.config.ts`，設定 `jsdom` 環境，
獨立於 Next.js 的 `next.config.js` 運行測試。

**理由**：
- Vitest 不需要 Next.js 的 build pipeline，可直接測試 `src/lib/` 的純函式
- `jsdom` 環境模擬 `localStorage` 與 DOM 操作
- 不需要 `@next/jest`（避免不必要的依賴）

**vitest.config.ts 重點設定**：
```typescript
import { defineConfig } from 'vitest/config'
import { resolve } from 'path'

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
  },
  resolve: {
    alias: { '@': resolve(__dirname, './src') },
  },
})
```
