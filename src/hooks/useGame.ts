'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSocket } from './useSocket';
import { GameRoom, Player } from '@/types/game';

export function useGame() {
  const { socket, isConnected } = useSocket();
  const [room, setRoom] = useState<GameRoom | null>(null);
  const [myPlayer, setMyPlayer] = useState<Player | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [waitingForPlayer, setWaitingForPlayer] = useState(false);
  const [playAgainRequested, setPlayAgainRequested] = useState(false);
  const [createdRoomId, setCreatedRoomId] = useState<string | null>(null);

  useEffect(() => {
    if (!socket) return;

    socket.on('room-created', (roomId: string) => {
      console.log('Room created:', roomId);
      setCreatedRoomId(roomId);
      setWaitingForPlayer(true);
      setError(null);
    });

    socket.on('room-joined', (room: GameRoom, player: Player) => {
      console.log('Room joined:', room.id);
      setRoom(room);
      setMyPlayer(player);
      setWaitingForPlayer(room.status === 'waiting');
      setCreatedRoomId(null);
      setError(null);
    });

    socket.on('player-joined', (player: Player) => {
      if (room) {
        setRoom({ ...room, players: [...room.players, player] });
        setWaitingForPlayer(false);
      }
    });

    socket.on('game-start', (room: GameRoom) => {
      setRoom(room);
      setWaitingForPlayer(false);
      if (myPlayer) {
        const updatedPlayer = room.players.find(p => p.socketId === socket.id);
        if (updatedPlayer) {
          setMyPlayer(updatedPlayer);
        }
      }
    });

    socket.on('move-made', (room: GameRoom) => {
      setRoom(room);
    });

    socket.on('game-won', (room: GameRoom) => {
      setRoom(room);
    });

    socket.on('game-draw', (room: GameRoom) => {
      setRoom(room);
    });

    socket.on('player-left', () => {
      setRoom(null);
      setMyPlayer(null);
    });

    socket.on('player-disconnected', (message: string) => {
      setError(message);
      setRoom(null);
    });

    socket.on('error', (message: string) => {
      console.error('Socket error:', message);
      setError(message);
    });

    return () => {
      socket.off('room-created');
      socket.off('room-joined');
      socket.off('player-joined');
      socket.off('game-start');
      socket.off('move-made');
      socket.off('game-won');
      socket.off('game-draw');
      socket.off('player-left');
      socket.off('player-disconnected');
      socket.off('error');
    };
  }, [socket, room]);

  const createRoom = useCallback(() => {
    if (!socket) return;
    setError(null);
    console.log('Emitting create-room');
    socket.emit('create-room');
  }, [socket]);

  const joinRoom = useCallback((roomId: string) => {
    if (!socket) return;
    setError(null);
    console.log('Emitting join-room:', roomId);
    socket.emit('join-room', roomId);
  }, [socket]);

  const makeMove = useCallback((cellIndex: number) => {
    if (!socket) return;
    socket.emit('make-move', cellIndex);
  }, [socket]);

  const playAgain = useCallback(() => {
    if (!socket) return;
    setPlayAgainRequested(true);
    socket.emit('play-again');
  }, [socket]);

  const leaveRoom = useCallback(() => {
    if (!socket) return;
    socket.emit('leave-room');
    setRoom(null);
    setMyPlayer(null);
    setWaitingForPlayer(false);
    setPlayAgainRequested(false);
    setCreatedRoomId(null);
  }, [socket]);

  return {
    socket,
    isConnected,
    room,
    myPlayer,
    error,
    waitingForPlayer,
    playAgainRequested,
    createdRoomId,
    createRoom,
    joinRoom,
    makeMove,
    playAgain,
    leaveRoom,
  };
}
