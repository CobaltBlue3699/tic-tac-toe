'use client';

import { useSocket } from '@/hooks/useSocket';
import { useGame } from '@/hooks/useGame';
import Board from '@/components/Board';
import { Copy, ArrowLeft, RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PlayerSymbol } from '@/types/game';

export default function GamePage() {
  const params = useParams();
  const roomId = params.roomId as string;
  const { isConnected } = useSocket();
  const { 
    room, 
    myPlayer, 
    error, 
    waitingForPlayer, 
    createRoom, 
    joinRoom, 
    makeMove, 
    playAgain, 
    leaveRoom 
  } = useGame();
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [myPlayAgain, setMyPlayAgain] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);

  useEffect(() => {
    if (isConnected && !room && !hasJoined) {
      console.log('GamePage: Joining room:', roomId);
      joinRoom(roomId);
      setHasJoined(true);
    }
  }, [isConnected, room, roomId, joinRoom, hasJoined]);

  const handleCellClick = (index: number) => {
    if (room && myPlayer && room.currentTurn === myPlayer.symbol && room.board[index] === null) {
      makeMove(index);
    }
  };

  const handleCopyRoomId = () => {
    navigator.clipboard.writeText(roomId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLeaveRoom = () => {
    leaveRoom();
    router.push('/');
  };

  const handlePlayAgain = () => {
    setMyPlayAgain(true);
    playAgain();
  };

  if (!room) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg">Joining room...</p>
        </div>
      </div>
    );
  }

  const isMyTurn = myPlayer ? room.currentTurn === myPlayer.symbol : false;
  const gameFinished = room.status === 'finished';
  const isWinner = room.winner === myPlayer?.symbol;
  const isDraw = room.winner === 'draw';

  return (
    <div className="min-h-screen flex flex-col items-center p-4 scanlines relative">
      <div className="max-w-lg w-full space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={handleLeaveRoom}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 dark:text-gray-400 
                     hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Leave
          </button>
          
          <div className="flex items-center gap-2">
            {isConnected ? (
              <span className="flex items-center gap-1 text-green-500 text-sm">
                <Wifi className="w-4 h-4" />
              </span>
            ) : (
              <span className="flex items-center gap-1 text-red-500 text-sm">
                <WifiOff className="w-4 h-4" />
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Room:</span>
            <span className="font-mono font-bold text-lg">{roomId}</span>
          </div>
          <button
            onClick={handleCopyRoomId}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
            title="Copy room ID"
          >
            {copied ? (
              <span className="text-green-500 text-sm">Copied!</span>
            ) : (
              <Copy className="w-5 h-5" />
            )}
          </button>
        </div>

        {waitingForPlayer && (
          <div className="text-center p-8 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <div className="w-12 h-12 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-lg">Waiting for opponent...</p>
            <p className="text-sm text-gray-500 mt-2">Share the room ID to invite a friend!</p>
          </div>
        )}

        {!waitingForPlayer && (
          <>
            <div className="flex items-center justify-center gap-8">
              <div className={`text-center ${room.currentTurn === 'X' ? 'opacity-100' : 'opacity-50'}`}>
                <div className={`text-2xl font-bold ${myPlayer?.symbol === 'X' ? 'text-[var(--neon-cyan)]' : 'text-gray-500'}`}>
                  X
                </div>
                <div className="text-sm text-gray-500">
                  {myPlayer?.symbol === 'X' ? 'You' : 'Opponent'}
                </div>
                {room.currentTurn === 'X' && (
                  <div className="text-xs text-[var(--neon-cyan)] mt-1">Turn</div>
                )}
              </div>
              <div className="text-3xl font-bold text-gray-400">VS</div>
              <div className={`text-center ${room.currentTurn === 'O' ? 'opacity-100' : 'opacity-50'}`}>
                <div className={`text-2xl font-bold ${myPlayer?.symbol === 'O' ? 'text-[var(--neon-pink)]' : 'text-gray-500'}`}>
                  O
                </div>
                <div className="text-sm text-gray-500">
                  {myPlayer?.symbol === 'O' ? 'You' : 'Opponent'}
                </div>
                {room.currentTurn === 'O' && (
                  <div className="text-xs text-[var(--neon-pink)] mt-1">Turn</div>
                )}
              </div>
            </div>

            <div className="flex justify-center">
              <Board
                board={room.board}
                onCellClick={handleCellClick}
                isMyTurn={isMyTurn}
                winningCells={room.winningCells}
                disabled={gameFinished}
              />
            </div>

            {gameFinished && (
              <div className="text-center space-y-4">
                {isWinner && (
                  <div className="text-3xl font-bold neon-glow text-[var(--neon-cyan)]">
                    You Win! 🎉
                  </div>
                )}
                {isDraw && (
                  <div className="text-3xl font-bold text-gray-500">
                    It's a Draw!
                  </div>
                )}
                {!isWinner && !isDraw && (
                  <div className="text-3xl font-bold text-[var(--neon-pink)]">
                    You Lose 😢
                  </div>
                )}
                
                <button
                  onClick={handlePlayAgain}
                  disabled={myPlayAgain}
                  className="flex items-center gap-2 mx-auto px-6 py-3 bg-[var(--cta)] text-white 
                           font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  <RefreshCw className={`w-5 h-5 ${myPlayAgain ? 'animate-spin' : ''}`} />
                  {myPlayAgain ? 'Waiting...' : 'Play Again'}
                </button>
              </div>
            )}

            {!gameFinished && (
              <div className="text-center text-lg">
                {isMyTurn ? (
                  <span className="text-[var(--neon-cyan)]">Your turn!</span>
                ) : (
                  <span className="text-gray-500">Waiting for opponent...</span>
                )}
              </div>
            )}
          </>
        )}

        {error && (
          <div className="p-4 bg-red-100 dark:bg-red-900/30 border border-red-400 rounded-lg">
            <p className="text-red-600 dark:text-red-400 text-center">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
}
