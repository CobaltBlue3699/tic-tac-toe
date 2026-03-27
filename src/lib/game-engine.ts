import { PlayerSymbol, GameRoom, Winner } from '../types/game';

export const BOARD_SIZE = 3;
export const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function initializeBoard(): (PlayerSymbol | null)[] {
  return Array(BOARD_SIZE * BOARD_SIZE).fill(null);
}

export function isValidMove(board: (PlayerSymbol | null)[], cellIndex: number): boolean {
  if (cellIndex < 0 || cellIndex >= BOARD_SIZE * BOARD_SIZE) {
    return false;
  }
  return board[cellIndex] === null;
}

export function makeMove(
  board: (PlayerSymbol | null)[],
  cellIndex: number,
  symbol: PlayerSymbol
): (PlayerSymbol | null)[] {
  const newBoard = [...board];
  newBoard[cellIndex] = symbol;
  return newBoard;
}

export function switchTurn(currentTurn: PlayerSymbol): PlayerSymbol {
  return currentTurn === 'X' ? 'O' : 'X';
}

export function checkWinner(board: (PlayerSymbol | null)[]): { winner: Winner; winningCells: number[] } {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], winningCells: combination };
    }
  }
  return { winner: null, winningCells: [] };
}

export function checkDraw(board: (PlayerSymbol | null)[]): boolean {
  return board.every((cell) => cell !== null);
}

export function createRoom(id: string): GameRoom {
  return {
    id,
    players: [],
    board: initializeBoard(),
    currentTurn: 'X',
    status: 'waiting',
    winner: null,
    winningCells: [],
  };
}

export function addPlayerToRoom(
  room: GameRoom,
  playerId: string,
  socketId: string
): GameRoom {
  const symbol: PlayerSymbol = room.players.length === 0 ? 'X' : 'O';
  const newPlayer = { id: playerId, symbol, socketId };
  const newPlayers = [...room.players, newPlayer];
  
  const newStatus = newPlayers.length === 2 ? 'playing' : 'waiting';
  
  return {
    ...room,
    players: newPlayers,
    status: newStatus,
  };
}

export function resetGame(room: GameRoom): GameRoom {
  const newBoard = initializeBoard();
  const swappedPlayers = room.players.map((p) => ({
    ...p,
    symbol: p.symbol === 'X' ? 'O' : 'X' as PlayerSymbol,
  }));
  
  return {
    ...room,
    players: swappedPlayers,
    board: newBoard,
    currentTurn: 'X',
    status: 'playing',
    winner: null,
    winningCells: [],
  };
}
