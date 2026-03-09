import { NextRequest, NextResponse } from "next/server";

/**
 * Rota fictícia "alvo" do flood no Lab do Iuri.
 * GET /api/ddos/target
 *
 * Com header "X-RateLimit-Enabled: true": aplica rate limiting (WAF simulado).
 * Máximo de REQUESTS_PER_WINDOW requisições por janela de 1 segundo; acima disso retorna 429.
 * Sem o header: sempre retorna 200 (servidor "desprotegido").
 *
 * Timestamps são guardados em memória no processo (funciona em dev e em instância única).
 */
const REQUESTS_PER_WINDOW = 15;
const WINDOW_MS = 1000;

// Armazena os timestamps das requisições (por instância do processo)
const requestTimestamps: number[] = [];

function pruneOldTimestamps(now: number): void {
  const cutoff = now - WINDOW_MS;
  while (requestTimestamps.length > 0 && requestTimestamps[0]! < cutoff) {
    requestTimestamps.shift();
  }
}

export async function GET(request: NextRequest) {
  const rateLimitEnabled =
    request.headers.get("x-ratelimit-enabled")?.toLowerCase() === "true";
  const now = Date.now();

  if (rateLimitEnabled) {
    pruneOldTimestamps(now);
    if (requestTimestamps.length >= REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        { error: "Too Many Requests", simulated: true },
        { status: 429 }
      );
    }
    requestTimestamps.push(now);
  }

  // Pequeno atraso para simular processamento e aumentar latência sob carga
  await new Promise((r) => setTimeout(r, 10 + Math.random() * 30));

  return NextResponse.json({
    ok: true,
    ts: now,
    simulated: true,
  });
}
