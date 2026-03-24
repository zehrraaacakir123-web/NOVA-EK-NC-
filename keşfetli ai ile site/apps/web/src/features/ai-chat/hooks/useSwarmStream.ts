import { useState } from 'react';

export interface LogItem {
  id: string;
  text: string;
}

export interface SwarmStreamState {
  isThinking: boolean;
  logs: LogItem[];
  finalOutput: string | null;
  error: string | null;
}

export function useSwarmStream() {
  const [state, setState] = useState<SwarmStreamState>({
    isThinking: false,
    logs: [],
    finalOutput: null,
    error: null
  });

  const generateSwarmResponse = async (message: string) => {
    setState({ isThinking: true, logs: [], finalOutput: null, error: null });

    try {
      const res = await fetch('/api/swarm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });

      if (!res.body) throw new Error("Müzakere akışı (Stream) açılamadı.");
      
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;

        if (value) {
          const chunk = decoder.decode(value);
          
          if (chunk.includes('[FINAL_PAYLOAD]')) {
             const parts = chunk.split('[FINAL_PAYLOAD]');
             const payloadStr = parts[1];
             try {
               const parsed = JSON.parse(payloadStr);
               setState(p => ({ ...p, finalOutput: parsed.output, isThinking: false }));
             } catch { 
               // Ignore partial chunk parse failures securely
             }
          } else {
             // TS Safe UUID implementation avoiding React key clashes for logs
             const timestamp = Date.now().toString() + Math.random().toString().slice(2, 6);
             setState(p => ({ 
               ...p, 
               logs: [...p.logs, { id: timestamp, text: chunk.trim() }] 
             }));
          }
        }
      }

    } catch (err: unknown) {
      // Unkown type checking preventing generic TS "any" leak flaws!
      let errorMessage = "Ajan bağlantı hatası.";
      if (err instanceof Error) {
        errorMessage = err.message;
      }
      setState(p => ({ ...p, error: errorMessage, isThinking: false }));
    }
  };

  return { ...state, generateSwarmResponse };
}
