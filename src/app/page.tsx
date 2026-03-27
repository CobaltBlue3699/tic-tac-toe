'use client';

import { useState, useEffect } from 'react';
import { useSocket } from '@/hooks/useSocket';
import { useGame } from '@/hooks/useGame';
import { Users, Copy, ArrowRight, Wifi, WifiOff } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Lobby() {
  const { isConnected } = useSocket();
  const { room, error, createdRoomId, joinRoom } = useGame();
  const [roomIdInput, setRoomIdInput] = useState('');
  const router = useRouter();

  const handleCreateRoom = () => {
    joinRoom('__CREATE__');
  };

  const handleJoinRoom = () => {
    if (roomIdInput.trim()) {
      joinRoom(roomIdInput.trim());
    }
  };

  useEffect(() => {
    if (room || createdRoomId) {
      const targetRoomId = room?.id || createdRoomId;
      if (targetRoomId) {
        router.push(`/game/${targetRoomId}`);
      }
    }
  }, [room, createdRoomId, router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 scanlines relative">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold neon-glow text-[var(--neon-cyan)] mb-2">
            OOXX
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Retro-Futuristic Tic-Tac-Toe
          </p>
        </div>

        <div className="flex justify-center items-center gap-2 text-sm">
          {isConnected ? (
            <span className="flex items-center gap-1 text-green-500">
              <Wifi className="w-4 h-4" /> Connected
            </span>
          ) : (
            <span className="flex items-center gap-1 text-red-500">
              <WifiOff className="w-4 h-4" /> Disconnected
            </span>
          )}
        </div>

        <div className="space-y-4">
          <button
            onClick={handleCreateRoom}
            disabled={!isConnected}
            className="w-full py-4 px-6 bg-[var(--cta)] text-white font-semibold rounded-lg 
                     hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 
                     disabled:cursor-not-allowed flex items-center justify-center gap-2 glitch"
          >
            <Users className="w-5 h-5" />
            Create Room
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300 dark:border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[var(--background)] text-gray-500">OR</span>
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={roomIdInput}
              onChange={(e) => setRoomIdInput(e.target.value)}
              placeholder="Enter room ID"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 
                       bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 
                       focus:ring-[var(--primary)] transition-all"
              onKeyDown={(e) => e.key === 'Enter' && handleJoinRoom()}
            />
            <button
              onClick={handleJoinRoom}
              disabled={!isConnected || !roomIdInput.trim()}
              className="px-6 py-3 bg-[var(--primary)] text-white font-semibold rounded-lg 
                       hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 
                       disabled:cursor-not-allowed flex items-center gap-1"
            >
              Join
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-100 dark:bg-red-900/30 border border-red-400 rounded-lg">
            <p className="text-red-600 dark:text-red-400 text-center">{error}</p>
          </div>
        )}

        <div className="text-center text-sm text-gray-500">
          <p>Create a room and share the ID with a friend!</p>
        </div>
      </div>
    </div>
  );
}
