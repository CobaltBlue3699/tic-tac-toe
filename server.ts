import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';
import { Server } from 'socket.io';
import { v4 as uuidv4 } from 'uuid';
import { GameRoom, Player, PlayerSymbol, Winner } from './src/types/game';
import {
  initializeBoard,
  isValidMove,
  makeMove,
  switchTurn,
  checkWinner,
  checkDraw,
  createRoom,
  addPlayerToRoom,
  resetGame,
} from './src/lib/game-engine';

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = parseInt(process.env.PORT || '3000', 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

const gameRooms = new Map<string, GameRoom>();
const socketToRoom = new Map<string, string>();

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    const parsedUrl = parse(req.url!, true);
    handle(req, res, parsedUrl);
  });

  const io = new Server(httpServer, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    socket.on('join-room', (roomId: string) => {
      console.log(`[join-room] Socket ${socket.id} trying to join room: ${roomId}`);
      
      if (roomId === '__CREATE__') {
        const newRoomId = uuidv4().substring(0, 8);
        const room = createRoom(newRoomId);
        
        const playerId = uuidv4();
        const roomWithPlayer = addPlayerToRoom(room, playerId, socket.id);
        gameRooms.set(newRoomId, roomWithPlayer);
        
        console.log(`[join-room] Creating new room ${newRoomId}, socket ${socket.id}`);
        
        socket.join(newRoomId);
        socketToRoom.set(socket.id, newRoomId);
        
        const myPlayer = roomWithPlayer.players[0];
        socket.emit('room-joined', roomWithPlayer, myPlayer);
        return;
      }
      
      const room = gameRooms.get(roomId);

      if (!room) {
        console.log(`[join-room] Room ${roomId} not found`);
        socket.emit('error', 'Room not found');
        return;
      }
      
      const existingPlayer = room.players.find(p => p.socketId === socket.id);
      if (existingPlayer) {
        console.log(`[join-room] Socket ${socket.id} already in room ${roomId}`);
        socket.emit('room-joined', room, existingPlayer);
        return;
      }

      console.log(`[join-room] Room ${roomId} found, players: ${room.players.length}`);
      
      if (room.players.length >= 2) {
        console.log(`[join-room] Room ${roomId} is full (${room.players.length} players)`);
        socket.emit('error', 'Room is full');
        return;
      }

      const playerId = uuidv4();
      const updatedRoom = addPlayerToRoom(room, playerId, socket.id);
      gameRooms.set(roomId, updatedRoom);

      socket.join(roomId);
      socketToRoom.set(socket.id, roomId);

      const myPlayer = updatedRoom.players[updatedRoom.players.length - 1];
      socket.emit('room-joined', updatedRoom, myPlayer);

      socket.to(roomId).emit('player-joined', myPlayer);

      if (updatedRoom.players.length === 2) {
        io.to(roomId).emit('game-start', updatedRoom);
      }
    });

    socket.on('make-move', (cellIndex: number) => {
      const roomId = socketToRoom.get(socket.id);
      if (!roomId) {
        socket.emit('error', 'You are not in a room');
        return;
      }

      const room = gameRooms.get(roomId);
      if (!room) {
        socket.emit('error', 'Room not found');
        return;
      }

      const player = room.players.find((p) => p.socketId === socket.id);
      if (!player) {
        socket.emit('error', 'Player not found');
        return;
      }

      if (room.status !== 'playing') {
        socket.emit('error', 'Game is not in progress');
        return;
      }

      if (room.currentTurn !== player.symbol) {
        socket.emit('error', 'It is not your turn');
        return;
      }

      if (!isValidMove(room.board, cellIndex)) {
        socket.emit('error', 'Cell is already occupied');
        return;
      }

      const newBoard = makeMove(room.board, cellIndex, player.symbol);
      const { winner, winningCells } = checkWinner(newBoard);

      let updatedRoom: GameRoom;

      if (winner) {
        updatedRoom = {
          ...room,
          board: newBoard,
          currentTurn: switchTurn(room.currentTurn),
          status: 'finished',
          winner,
          winningCells,
        };
        gameRooms.set(roomId, updatedRoom);
        io.to(roomId).emit('game-won', updatedRoom);
      } else if (checkDraw(newBoard)) {
        updatedRoom = {
          ...room,
          board: newBoard,
          status: 'finished',
          winner: 'draw' as Winner,
          winningCells: [],
        };
        gameRooms.set(roomId, updatedRoom);
        io.to(roomId).emit('game-draw', updatedRoom);
      } else {
        updatedRoom = {
          ...room,
          board: newBoard,
          currentTurn: switchTurn(room.currentTurn),
        };
        gameRooms.set(roomId, updatedRoom);
        io.to(roomId).emit('move-made', updatedRoom);
      }
    });

    socket.on('play-again', () => {
      const roomId = socketToRoom.get(socket.id);
      if (!roomId) return;

      const room = gameRooms.get(roomId);
      if (!room || room.status !== 'finished') return;

      const player = room.players.find((p) => p.socketId === socket.id);
      if (!player) return;

      const newRoom = resetGame(room);
      gameRooms.set(roomId, newRoom);
      io.to(roomId).emit('game-start', newRoom);
    });

    socket.on('leave-room', () => {
      handlePlayerLeave(socket, io);
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
      handlePlayerLeave(socket, io);
    });

    socket.on('get-room-list', () => {
      const rooms = Array.from(gameRooms.entries())
        .filter(([, room]) => room.status === 'waiting')
        .map(([id, room]) => ({
          id,
          playerCount: room.players.length,
        }));
      socket.emit('room-list', rooms);
    });
  });

  function handlePlayerLeave(socket: any, io: Server) {
    const roomId = socketToRoom.get(socket.id);
    if (!roomId) return;

    const room = gameRooms.get(roomId);
    if (!room) return;

    const player = room.players.find((p) => p.socketId === socket.id);
    if (!player) return;

    socketToRoom.delete(socket.id);

    if (room.players.length === 1 || room.status === 'waiting') {
      gameRooms.delete(roomId);
      io.to(roomId).emit('player-left', player.id);
    } else {
      const remainingPlayer = room.players.find((p) => p.socketId !== socket.id);
      if (remainingPlayer) {
        io.to(roomId).emit('player-disconnected', 'Opponent disconnected');
      }
      gameRooms.delete(roomId);
    }

    socket.leave(roomId);
  }

  httpServer.listen(port, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
