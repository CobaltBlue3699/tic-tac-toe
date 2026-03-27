# OOXX - Retro-Futuristic Tic-Tac-Toe

A real-time multiplayer Tic-Tac-Toe game built with Next.js and Socket.IO. Play against a friend in the same room!

## Features

- Create and join game rooms
- Real-time multiplayer gameplay
- Retro-futuristic visual design with neon effects
- Responsive layout for mobile and desktop
- Copy room ID to share with friends
- Play again functionality after game ends

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Real-time**: Socket.IO
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

Run the server with Socket.IO support:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## How to Play

1. Click "Create Room" to create a new game room
2. Share the room ID with your friend
3. Your friend enters the room ID and clicks "Join"
4. The game starts automatically when both players are in the room
5. Take turns clicking on cells to place your symbol (X or O)
6. Get three in a row to win!
7. Click "Play Again" to start a new game after the match ends

## Project Structure

```
ooxx/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── page.tsx         # Lobby page
│   │   ├── layout.tsx       # Root layout with fonts
│   │   ├── providers.tsx    # SocketProvider wrapper
│   │   └── game/[roomId]/   # Game room page
│   ├── components/          # React components
│   │   ├── Board.tsx        # Game board
│   │   └── Cell.tsx         # Individual cell
│   ├── context/             # React context
│   │   └── SocketContext.tsx # Global socket singleton
│   ├── hooks/               # Custom React hooks
│   │   ├── useSocket.ts     # Re-exports SocketContext
│   │   └── useGame.ts       # Game state + actions
│   ├── lib/                 # Game logic
│   │   └── game-engine.ts   # Game rules
│   └── types/               # TypeScript definitions
│       └── game.ts          # Game types
├── server.ts                # Custom server with Socket.IO
├── tsconfig.json            # Client TypeScript config
└── tsconfig.server.json     # Server TypeScript config
```

## License

MIT
