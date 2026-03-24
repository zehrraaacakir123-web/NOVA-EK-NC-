import { RouterAgent } from "./agents/router-agent";
import { CoderAgent } from "./agents/coder-agent";
import { ReviewerAgent } from "./agents/reviewer-agent";
import { AgentContext } from "./agents/base-agent";
import { randomUUID } from "node:crypto";

export interface SwarmResult {
  finalOutput: string;
  iterations: number;
  timeSpentMs: number;
  qualityPassed: boolean;
}

export class SwarmEngine {
  private router = new RouterAgent();
  private coder = new CoderAgent();
  private reviewer = new ReviewerAgent();

  public async executeTask(userRequest: string): Promise<SwarmResult> {
    const startTime = Date.now();
    const sessionId = randomUUID();
    
    // Güvenlik Koruması! Çok uzun sorgular OOM (Out of Memory) yaratmasın diye karakter limiti!
    const safeRequest = userRequest.length > 2000 ? userRequest.substring(0, 2000) : userRequest;

    const ctx: AgentContext = { taskId: sessionId, originalRequest: safeRequest, memory: [] };

    // 1. FAST ROUTING
    await this.router.run(`Analyze strictly: ${safeRequest}`, ctx);

    let draftCode = "";
    let isApproved = false;
    let iterations = 0;
    
    // Flaw Mitigation: Daha önce 5'ti, GPU timeout olmasın diye 3'e çekildi (Erken Kırılım / Early Guard).
    const MAX_ITERATIONS = 3; 

    while (!isApproved && iterations < MAX_ITERATIONS) {
      iterations++;

      // 2. ÜRETİM 
      draftCode = await this.coder.run(
        `Görev: ${safeRequest}. \nBellekte daha önce QA red yediyse düzelt:`, 
        ctx
      );

      // 3. İNCELEME Taraması (QA)
      const reviewResult = await this.reviewer.run(`Aşağıdaki çıktıyı sertçe kontrol et:\n\n${draftCode}`, ctx);

      if (reviewResult.includes("APPROVE_100")) {
        isApproved = true;
      } else {
        ctx.memory.push(`SÜRÜ BİLGİSİ - İTİRAZ (Iter: ${iterations}):\n${reviewResult}`);
      }
    }

    if (!isApproved) {
      // 3 denemeye rağmen AI'dan kaliteli sonuç çıkmadı. (Kusursuz Fallback Mekanizması).
      // Kullanıcıya çöp veya sorunlu metin dönmek yerine güvenli bir sistem geri bildirimi dönülür.
      return { 
        finalOutput: "AI Ajanları en iyi kaliteye ulaşamadı (Quality threshold not met). Son üretilen taslak gizlendi. Lütfen soruyu daha farklı sorun.", 
        iterations, 
        timeSpentMs: Date.now() - startTime,
        qualityPassed: false
      };
    }

    return {
      finalOutput: draftCode,
      iterations,
      timeSpentMs: Date.now() - startTime,
      qualityPassed: true
    };
  }
}
