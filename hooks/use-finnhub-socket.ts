import { useEffect, useRef, useState } from "react";

const FINNHUB_URL = 'wss://ws.finnhub.io?token=cvt2pe9r01qhup0ttqo0cvt2pe9r01qhup0ttqog';

export const useFinnhubSocket = () => {
  const socketRef = useRef<WebSocket | null>(null);
  const [message, setMessage] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const socket = new WebSocket(FINNHUB_URL);
    socketRef.current = socket;

    const symbols = ['AAPL', 'BINANCE:BTCUSDT', 'IC MARKETS:1'];

    socket.addEventListener('open', () => {
      setIsOpen(true);
      symbols.forEach(symbol => {
        socket.send(JSON.stringify({ type: 'subscribe', symbol }));
      });
    });

    socket.addEventListener('message', (event) => {
      console.log("Message from server:", event.data);
      setMessage(JSON.parse(event.data));
    });

    // Cleanup
    return () => {
      if (socket.readyState === WebSocket.OPEN) {
        symbols.forEach(symbol => {
          socket.send(JSON.stringify({ type: 'unsubscribe', symbol }));
        });
      }

      socket.close();
      setIsOpen(false);
    };
  }, []);

  return {
    send: (data: any) => {
      if (socketRef.current?.readyState === WebSocket.OPEN) {
        socketRef.current.send(JSON.stringify(data));
      } else {
        console.warn("WebSocket not open yet");
      }
    },
    message,
    isOpen,
  };
};
