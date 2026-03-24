/**
 * LOCAL LLM CLIENT (NO API KEYS)
 * Bu istemci vLLM, Ollama veya LocalAI gibi kendi sunucunuzda koşan 
 * modellere (örn: Llama-3-70B, Qwen-Coder) bağlanır.
 * 
 * Hedef: Dünyanın en hızlı token/sec üretimini FP8 Quantization ile sağlamak.
 */
export interface LocalLLMPayload {
  model: string;
  messages: Array<{ role: 'system' | 'user' | 'assistant', content: string }>;
  temperature?: number;
  max_tokens?: number;
  // Özel performans flag'leri (örn: KV Cache, FlashAttention)
  use_flash_attention?: boolean; 
}

export class LocalLLMClient {
  private readonly baseUrl: string;

  constructor(customUrl: string = 'http://127.0.0.1:11434/api/chat') {
    // API KEY KULLANILMAZ. Doğrudan GPU sunucusuna/Ollama'ya atılır.
    this.baseUrl = customUrl; 
  }

  public async generate(payload: LocalLLMPayload): Promise<string> {
    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // NO AUTHORIZATION HEADER. FULLY PRIVATE.
        },
        body: JSON.stringify({
          model: payload.model || 'qwen2.5-coder', // Varsayılan güçlü yerel model
          messages: payload.messages,
          stream: false,
          options: {
            temperature: payload.temperature ?? 0.2,
            num_ctx: 32768, // 32K Dev Context Window
          }
        })
      });

      if (!response.ok) {
         throw new Error(`GPU Backend Error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.message?.content || "";

    } catch (error) {
      console.error("[LOCAL LLM FATAL ERROR] Sunucu yanıt vermedi.", error);
      throw error;
    }
  }

  /**
   * SSE (Server-Sent Events) için Real-time Streaming (Agent Düşünürken UI'a aktarmak için)
   */
  public async *stream(payload: LocalLLMPayload): AsyncGenerator<string, void, unknown> {
    // Stream implementasyonu...
    yield "Streaming is processing natively on local GPU...";
  }
}
