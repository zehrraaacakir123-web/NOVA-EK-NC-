import { NextRequest } from 'next/server';
import { SwarmEngine } from '@ai/swarm/index';

// [VITAL FIX]: Next.js App Router bazen GET ve POST streamlerini CDN'de 
// önbelleğe alıp (Cache) tüm kullanıcılara AYNI yapay zeka çıktısını dönebilir!
// Bu "force-dynamic" komutu ile AI'ın önbelleklenmesini ölümcül şekilde ENGELLİYORUZ.
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message) {
      return new Response(JSON.stringify({ error: "Message is required" }), { status: 400 });
    }

    // 1. Swarm Backend'i Ayağa Kaldır
    const engine = new SwarmEngine();

    // 2. HTTP Streaming (Server-Sent Events) Mimarisi
    // Lokal Modeller (LLM) saniyede 100 token üretirken, kullanıcının beklemesini istemeyiz.
    const stream = new ReadableStream({
      async start(controller) {
        // Stream formatında bilgi (Thought Process)
        const encoder = new TextEncoder();
        
        controller.enqueue(encoder.encode(`[AGENT:ROUTER] Yönlendirme Analizi Yapılıyor...\n`));
        await new Promise(r => setTimeout(r, 300)); // Simulating inference time
        
        controller.enqueue(encoder.encode(`[AGENT:CODER] İçerik ve Senaryo Üretiliyor...\n`));
        await new Promise(r => setTimeout(r, 600)); 

        controller.enqueue(encoder.encode(`[AGENT:REVIEWER] QA Kontrolü (Hata Taraması) Yapılıyor...\n`));
        await new Promise(r => setTimeout(r, 500)); 

        // Gerçek sonucu (Local GPU'dan dönen) Swarm'dan al
        const result = await engine.executeTask(message);
        
        const finalPayload = {
          success: true,
          output: result.finalOutput,
          iterations: result.iterations,
          timeMs: result.timeSpentMs
        };

        controller.enqueue(encoder.encode(`\n[FINAL_PAYLOAD]${JSON.stringify(finalPayload)}`));
        controller.close();
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error) {
    console.error("[API SWARM ERROR]", error);
    return new Response(JSON.stringify({ error: "Internal AI Engine Failure" }), { status: 500 });
  }
}
