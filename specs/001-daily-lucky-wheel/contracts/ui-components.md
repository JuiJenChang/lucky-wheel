# UI 元件契約：每日幸運轉盤

**日期**：2026-04-13
**功能**：[spec.md](../spec.md)

## WheelSpinner

轉盤主元件，以 SVG 渲染六個扇形，支援旋轉動畫。

```typescript
interface WheelSpinnerProps {
  segments: WheelSegment[]       // 六個扇形的設定資料
  rotation: number               // 目前旋轉角度（度）
  isSpinning: boolean            // 是否正在旋轉
  onSpinComplete: () => void     // 動畫結束後的回呼函式
}
```

**行為契約**：
- MUST 渲染正好 `segments.length` 個扇形（本功能固定為 6）
- 每個扇形 MUST 顯示 `segment.label` 文字
- `isSpinning === true` 時，MUST 播放旋轉動畫（CSS transition，3 秒 ease-out）
- 動畫結束後 MUST 呼叫 `onSpinComplete()`
- 轉盤中央 MUST 渲染 `<SpinButton>`（作為子元件嵌入）
- 有一個固定指針（▼）指向轉盤頂部，用於指示結果

---

## SpinButton

嵌入轉盤中央的啟動按鈕。

```typescript
interface SpinButtonProps {
  onClick: () => void    // 點擊啟動轉動
  disabled: boolean      // true = 今日已轉動或正在旋轉中
  label: string          // 按鈕文字，例如 "轉動！" 或 "明日再來"
}
```

**行為契約**：
- `disabled === true` 時，MUST NOT 觸發 `onClick`
- `disabled === true` 時，MUST 呈現視覺上可辨識的禁用狀態（降低透明度或顏色變灰）
- 按鈕 MUST 位於轉盤中央（z-index 高於 SVG 扇形）
- 按鈕 MUST 為圓形，直徑約為轉盤直徑的 25%

---

## ResultModal

顯示轉動結果的彈窗元件，使用 shadcn/ui Dialog。

```typescript
interface ResultModalProps {
  isOpen: boolean              // 控制彈窗開關
  result: WheelSegment | null  // 獲得的獎項（null 時不渲染內容）
  onClose: () => void          // 關閉彈窗的回呼
}
```

**行為契約**：
- `isOpen === true && result !== null` 時 MUST 顯示彈窗
- 彈窗 MUST 顯示：獎項類型標籤（「獎品」或「現金」）、`result.label`、`result.description`
- 使用者點擊「關閉」或按 ESC 鍵 MUST 觸發 `onClose()`
- 彈窗關閉後，頁面 MUST 顯示「今日已轉過，明天再來！」提示訊息

---

## AlreadySpunBanner

已使用提示橫幅，顯示每日限制資訊。

```typescript
interface AlreadySpunBannerProps {
  lastResult: WheelSegment    // 今日已獲得的獎項
  nextSpinTime: Date          // 下次可轉動時間（明日 00:00）
}
```

**行為契約**：
- MUST 顯示今日已獲獎項名稱
- MUST 顯示距離下次可轉動的倒數時間（格式：`HH:MM:SS` 或「明日 XX:XX 可轉動」）
- 轉盤中央的 SpinButton MUST 同時顯示 `disabled` 狀態
