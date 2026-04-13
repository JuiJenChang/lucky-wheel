# 資料模型：每日幸運轉盤

**日期**：2026-04-13
**功能**：[spec.md](./spec.md)

## 實體

### WheelSegment（轉盤扇形）

轉盤的每一個扇形格子，包含獎項資訊與視覺設定。

```typescript
interface WheelSegment {
  id: string           // 唯一識別碼，例如 "prize-a", "cash-1"
  label: string        // 顯示在扇形上的文字，例如 "獎品 A"
  type: 'prize' | 'cash'  // 獎項類型：實物獎品 or 現金獎勵
  description: string  // 獎項說明，例如 "精美餐具組一套"
  color: string        // 扇形背景色（CSS 顏色值）
  textColor: string    // 扇形文字色（確保對比度）
}
```

**驗證規則**：
- `id` MUST 唯一
- `label` MUST 非空字串，MUST ≤ 6 個字（轉盤顯示空間限制）
- `type` MUST 為 `'prize'` 或 `'cash'`
- `color` MUST 為有效 CSS 顏色值

**靜態設定（`src/lib/wheel-config.ts`）**：

```typescript
export const WHEEL_SEGMENTS: WheelSegment[] = [
  { id: 'prize-a',  label: '獎品 A', type: 'prize', description: '精美餐具組一套',  color: '#FF6B6B', textColor: '#FFFFFF' },
  { id: 'cash-1',   label: '現金 50', type: 'cash',  description: '現金獎勵 50 元',  color: '#4ECDC4', textColor: '#FFFFFF' },
  { id: 'prize-b',  label: '獎品 B', type: 'prize', description: '保溫杯乙個',     color: '#45B7D1', textColor: '#FFFFFF' },
  { id: 'prize-c',  label: '獎品 C', type: 'prize', description: '精裝書籍一本',   color: '#96CEB4', textColor: '#FFFFFF' },
  { id: 'cash-2',   label: '現金 100', type: 'cash', description: '現金獎勵 100 元', color: '#FFEAA7', textColor: '#2D3436' },
  { id: 'prize-d',  label: '獎品 D', type: 'prize', description: '手工皂禮盒組',   color: '#DDA0DD', textColor: '#FFFFFF' },
]
```

---

### SpinRecord（轉動紀錄）

儲存於 `localStorage`，記錄使用者最後一次轉動的日期與結果。

```typescript
interface SpinRecord {
  lastSpinDate: string    // ISO 日期字串，格式 "YYYY-MM-DD"
  lastSpinResult: string  // 最後轉動結果的 segment.id
}
```

**localStorage key**：
- `lucky-wheel:last-spin-date` → `"2026-04-13"`
- `lucky-wheel:last-spin-result` → `"prize-a"`

**驗證規則**：
- `lastSpinDate` MUST 符合 `YYYY-MM-DD` 格式
- `lastSpinResult` MUST 對應 `WHEEL_SEGMENTS` 中的某個 `id`
- 若 localStorage 無資料，視為從未轉動過

---

### SpinState（元件狀態）

轉盤元件的執行時狀態，不持久化。

```typescript
type SpinStatus = 'idle' | 'spinning' | 'done' | 'already_spun'

interface SpinState {
  status: SpinStatus
  currentRotation: number    // 目前累計旋轉角度（度）
  result: WheelSegment | null // 本次結果（done 狀態時有值）
  nextSpinTime: Date | null   // 下次可轉動時間（already_spun 狀態時有值）
}
```

**狀態轉換**：

```
idle ──[點擊按鈕，今日未轉動]──→ spinning ──[動畫結束]──→ done
idle ──[點擊按鈕，今日已轉動]──→ already_spun
done ──[關閉結果彈窗]──────────→ already_spun
```

---

## 業務規則

1. **每日重置**：以本地裝置時鐘的日期（`YYYY-MM-DD`）為準，日期變更即重置。
2. **均勻機率**：六格各佔 1/6 機率（≈16.67%），無權重差異。
3. **動畫時長**：旋轉動畫固定 3 秒，含緩速停止效果（`ease-out`）。
4. **旋轉圈數**：至少 720°（2 圈），最多 1800°（5 圈）加上目標扇形角度。
