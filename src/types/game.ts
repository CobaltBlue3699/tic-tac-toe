export type PlayerSymbol = 'X' | 'O';
export type GameStatus = 'waiting' | 'playing' | 'finished';
export type Winner = PlayerSymbol | 'draw' | null;

export interface Player {
  id: string;
  symbol: PlayerSymbol;
  socketId: string;
}

export interface GameRoom {
  id: string;
  players: Player[];
  board: (PlayerSymbol | null)[];
  currentTurn: PlayerSymbol;
  status: GameStatus;
  winner: Winner;
  winningCells: number[];
}

export interface GameState {
  room: GameRoom | null;
  myPlayer: Player | null;
  isConnected: boolean;
  error: string | null;
}

export interface ServerToClientEvents {
  'room-created': (roomId: string) => void;
  'room-joined': (room: GameRoom, player: Player) => void;
  'player-joined': (player: Player) => void;
  'game-start': (room: GameRoom) => void;
  'move-made': (room: GameRoom) => void;
  'game-won': (room: GameRoom) => void;
  'game-draw': (room: GameRoom) => void;
  'player-left': (playerId: string) => void;
  'player-disconnected': (message: string) => void;
  'error': (message: string) => void;
  'room-list': (rooms: { id: string; playerCount: number }[]) => void;
}

export interface ClientToServerEvents {
  'create-room': () => void;
  'join-room': (roomId: string) => void;
  'make-move': (cellIndex: number) => void;
  'play-again': () => void;
  'leave-room': () => void;
  'get-room-list': () => void;
}
