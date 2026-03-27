# src/

Main source code for the OOXX game.

## STRUCTURE

```
src/
├── app/           # Next.js App Router pages (lobby + game room)
├── components/    # Reusable UI (Board, Cell)
├── context/       # React context (SocketProvider)
├── hooks/         # Custom hooks (useSocket, useGame)
├── lib/           # Game logic (game-engine.ts)
└── types/         # TypeScript interfaces
```

## KEY FILES

| File | Purpose |
|------|---------|
| `lib/game-engine.ts` | Board init, move validation, win/draw detection |
| `hooks/useGame.ts` | Game state management, socket event handlers |
| `context/SocketContext.tsx` | Global socket singleton (persists across navigation) |
| `types/game.ts` | Shared types (GameRoom, Player, socket events) |

## DATA FLOW

```
User Action → useGame hook → Socket.IO emit → server.ts
                                                    ↓
UI update ← useGame hook ← Socket.IO on ← server response
```

## NOTES

- `useSocket` re-exports `SocketContext` - always use the context version
- `useGame` manages all game state (room, player, turn, errors)
- Components are pure display - no socket logic