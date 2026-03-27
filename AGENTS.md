<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# PROJECT KNOWLEDGE BASE

**Generated:** 2026-03-27
**Commit:** 44b741d
**Branch:** main

## OVERVIEW

Real-time multiplayer Tic-Tac-Toe (OOXX) game. Next.js 16 App Router + Socket.IO server + TypeScript + Tailwind CSS v4.

## STRUCTURE

```
ooxx/
├── server.ts                    # Custom Node.js server (Next.js + Socket.IO)
├── src/
│   ├── app/                     # Next.js App Router pages
│   │   ├── page.tsx             # Lobby: create/join room
│   │   ├── layout.tsx           # Root layout with fonts
│   │   ├── providers.tsx        # SocketProvider wrapper
│   │   └── game/[roomId]/page.tsx  # Game room
│   ├── components/              # UI components
│   │   ├── Board.tsx            # 3x3 game board
│   │   └── Cell.tsx             # Individual cell
│   ├── context/                 # React context
│   │   └── SocketContext.tsx    # Global socket singleton
│   ├── hooks/                   # Custom hooks
│   │   ├── useSocket.ts         # Re-exports SocketContext
│   │   └── useGame.ts           # Game state + actions
│   ├── lib/                     # Game logic
│   │   └── game-engine.ts       # Board init, validation, win detection
│   └── types/                   # TypeScript types
│       └── game.ts              # GameRoom, Player, events
├── tsconfig.json                # Client TypeScript config
└── tsconfig.server.json         # Server TypeScript config
```

## WHERE TO LOOK

| Task | Location | Notes |
|------|----------|-------|
| Game logic | `src/lib/game-engine.ts` | Win detection, move validation |
| Socket events | `server.ts` (server), `src/hooks/useGame.ts` (client) | Bidirectional |
| Room management | `server.ts` lines 26-27 | In-memory Maps |
| UI components | `src/components/` | Board, Cell |
| Type definitions | `src/types/game.ts` | Shared client/server |

## CONVENTIONS

- Socket singleton pattern: `globalSocket` in SocketContext persists across page navigation
- Create room via `joinRoom('__CREATE__')` - not a separate event
- Server checks if socket already in room before adding (re-navigation support)
- `game-start` event also updates `myPlayer` (symbol swap on rematch)

## ANTI-PATTERNS (THIS PROJECT)

- NEVER disconnect socket on page navigation (causes room state loss)
- NEVER add player to room twice (check existing player first)
- NEVER rely on `room-created` event alone (use `room-joined` for player state)
- NEVER forget to update `myPlayer` on `game-start` (symbol swap)

## COMMANDS

```bash
npm run dev          # Start server (ts-node + Next.js + Socket.IO)
npm run build        # Build Next.js (production)
npm run lint         # ESLint
```

## NOTES

- Server runs on port 3000 (custom server.ts, not `next dev`)
- In-memory state: rooms lost on server restart
- Socket.IO path: `/socket.io` (default)
- Fonts: Poppins (body) + Righteous (headings) via next/font/google
