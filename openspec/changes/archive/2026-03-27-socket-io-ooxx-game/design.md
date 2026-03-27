## Context

這是一個全新的專案，使用 Next.js App Router 架構開發即時多人井字棋遊戲。需要整合 Socket.IO 實現玩家間的即時通訊，並管理遊戲狀態同步。

技術環境：
- Framework: Next.js 14+ (App Router)
- Language: TypeScript
- 即時通訊: Socket.IO
- 狀態管理: 伺服器端遊戲狀態 + 客戶端同步

## Goals / Non-Goals

**Goals:**
- 實現兩位玩家即時對戰的井字棋遊戲
- 支援房間制配對（建立/加入房間）
- 即時同步棋盤狀態、回合切換、勝負結果
- 提供直覺的遊戲介面
- 保持程式碼結構清晰，便於維護和擴展

**Non-Goals:**
- 不實作使用者帳號系統（匿名遊玩）
- 不實作遊戲歷史記錄或持久化儲存
- 不實作 AI 對戰模式
- 不實作排行榜或配對系統
- 不支援觀戰模式

## Decisions

### Decision 1: Socket.IO 整合方式

**選擇**: 自訂 Node.js Server + Socket.IO

**理由**: Next.js 原生不支援 WebSocket，需要自訂伺服器來運行 Socket.IO。使用 `server.js` 檔案啟動 Next.js 並附加 Socket.IO。

**替代方案**:
- `socket.io` with `next-connect`: 較複雜的整合
- 純 HTTP polling: 延遲較高，不適合即時遊戲
- Pusher/Ably 等第三方服務: 增加成本和依賴

### Decision 2: 遊戲狀態管理

**選擇**: 伺服器端記憶體儲存 + Socket.IO 事件廣播

**理由**: 遊戲是暫時性的，不需要資料庫持久化。伺服器端維護遊戲房間狀態，透過 Socket.IO 廣播給房間內的玩家。

**房間資料結構**:
```typescript
interface GameRoom {
  id: string;
  players: { [socketId: string]: 'X' | 'O' };
  board: (null | 'X' | 'O')[];
  currentTurn: 'X' | 'O';
  status: 'waiting' | 'playing' | 'finished';
  winner: 'X' | 'O' | 'draw' | null;
}
```

### Decision 3: 前端架構

**選擇**: React Context + Socket.IO Client Hook

**理由**: 使用自訂 Hook 封裝 Socket.IO 邏輯，透過 Context 提供遊戲狀態給整個元件樹。

**結構**:
- `useSocket`: 管理 Socket 連線
- `useGame`: 提供遊戲狀態和操作方法
- `GameProvider`: Context Provider

### Decision 4: 專案結構

```
/testbed
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx          # 遊戲大廳
│   │   └── game/[roomId]/page.tsx  # 遊戲房間
│   ├── components/
│   │   ├── Board.tsx         # 棋盤元件
│   │   ├── Cell.tsx          # 格子元件
│   │   ├── GameInfo.tsx      # 遊戲資訊
│   │   └── Lobby.tsx         # 大廳元件
│   ├── hooks/
│   │   ├── useSocket.ts
│   │   └── useGame.ts
│   ├── context/
│   │   └── GameContext.tsx
│   ├── lib/
│   │   └── game-engine.ts    # 遊戲邏輯
│   └── types/
│       └── game.ts
├── server.ts                 # 自訂伺服器 (Next.js + Socket.IO)
├── package.json
├── tsconfig.json
└── next.config.js
```

## Risks / Trade-offs

- **風險**: 記憶體儲存的遊戲狀態在伺服器重啟後會遺失
  - **緩解**: 可接受的限制，遊戲本質上是暫時性的

- **風險**: 單一伺服器無法水平擴展
  - **緩解**: 對於小型遊戲專案可接受，未來可引入 Redis Adapter

- **風險**: 沒有身份驗證，可能有惡意用戶
  - **緩解**: 限制為單一遊戲對戰，影響範圍有限

- **權衡**: 自訂伺服器增加了部署複雜度
  - **理由**: 這是使用 Socket.IO 的必要權衡

## Migration Plan

全新專案，無需遷移。

部署步驟:
1. `npm install` 安裝依賴
2. `npm run build` 建置專案
3. `node server.js` 啟動伺服器

需要支援 WebSocket 的託管環境（如 Railway、Render、VPS）。
