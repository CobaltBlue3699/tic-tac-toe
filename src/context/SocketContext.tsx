'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import { ServerToClientEvents, ClientToServerEvents } from '@/types/game';

type GameSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

interface SocketContextType {
  socket: GameSocket | null;
  isConnected: boolean;
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  isConnected: false,
});

let globalSocket: GameSocket | null = null;

export function SocketProvider({ children }: { children: ReactNode }) {
  const [socket, setSocket] = useState<GameSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!globalSocket) {
      globalSocket = io({
        transports: ['polling', 'websocket'],
      }) as GameSocket;
      
      globalSocket.on('connect', () => {
        console.log('Socket connected:', globalSocket?.id);
        setIsConnected(true);
      });

      globalSocket.on('disconnect', () => {
        console.log('Socket disconnected');
        setIsConnected(false);
      });

      globalSocket.on('connect_error', (error) => {
        console.error('Socket connection error:', error);
      });

      globalSocket.on('error', (error) => {
        console.error('Socket error:', error);
      });
    }
    
    setSocket(globalSocket);

    return () => {
    };
  }, []);

  return (
    <SocketContext.Provider value={{ socket, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  const context = useContext(SocketContext);
  return context;
}
