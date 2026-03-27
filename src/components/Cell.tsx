'use client';

import { PlayerSymbol } from '@/types/game';

interface CellProps {
  value: PlayerSymbol | null;
  index: number;
  onClick: (index: number) => void;
  isMyTurn: boolean;
  isWinningCell: boolean;
  disabled: boolean;
}

export default function Cell({ value, index, onClick, isMyTurn, isWinningCell, disabled }: CellProps) {
  const handleClick = () => {
    if (!disabled && isMyTurn && !value) {
      onClick(index);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || !isMyTurn || value !== null}
      className={`
        w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 
        flex items-center justify-center 
        text-5xl sm:text-6xl font-bold
        rounded-lg border-2 transition-all duration-200
        ${isWinningCell 
          ? 'border-[var(--neon-pink)] bg-pink-500/20 neon-border' 
          : 'border-gray-300 dark:border-gray-600'
        }
        ${value === null && isMyTurn && !disabled 
          ? 'cursor-pointer hover:border-[var(--neon-cyan)] hover:bg-cyan-500/10' 
          : 'cursor-not-allowed'
        }
        ${value === 'X' ? 'text-[var(--neon-cyan)]' : ''}
        ${value === 'O' ? 'text-[var(--neon-pink)]' : ''}
        ${disabled || !isMyTurn || value !== null ? 'opacity-100' : ''}
        bg-white dark:bg-gray-800
      `}
    >
      {value && (
        <span className={`
          ${value === 'X' ? 'neon-glow text-[var(--neon-cyan)]' : 'text-[var(--neon-pink)]'}
          ${isWinningCell ? 'animate-pulse' : ''}
        `}>
          {value}
        </span>
      )}
    </button>
  );
}
