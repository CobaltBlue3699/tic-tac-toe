'use client';

import Cell from './Cell';
import { PlayerSymbol } from '@/types/game';

interface BoardProps {
  board: (PlayerSymbol | null)[];
  onCellClick: (index: number) => void;
  isMyTurn: boolean;
  winningCells: number[];
  disabled: boolean;
}

export default function Board({ board, onCellClick, isMyTurn, winningCells, disabled }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          index={index}
          onClick={onCellClick}
          isMyTurn={isMyTurn}
          isWinningCell={winningCells.includes(index)}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
