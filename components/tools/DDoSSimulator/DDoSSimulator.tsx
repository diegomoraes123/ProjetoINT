"use client";

import { useState, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TheoryCard } from "../TheoryCard";
import { ShieldAlert, Shield, Activity, Zap } from "lucide-react";

const TARGET_URL = "/api/ddos/target";
const FLOOD_CONCURRENCY = 25;
const FLOOD_INTERVAL_MS = 80;
const HEALTH_GOOD_THRESHOLD = 80;
const HEALTH_WARN_THRESHOLD = 50;

/**
 * Simulador de DDoS e Rate Limiting.
 * Botão de flood, toggle de rate limit (WAF), medidor de saúde e contadores 200/429.
 */
export function DDoSSimulator() {
  const [rateLimitOn, setRateLimitOn] = useState(false);
  const [flooding, setFlooding] = useState(false);
  const [stats, setStats] = useState({
    success: 0,
    blocked: 0,
    totalLatency: 0,
    requestCount: 0,
  });
  const abortRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runOneRequest = useCallback(async (): Promise<{ status: number; latency: number }> => {
    const start = performance.now();
    try {
      const res = await fetch(TARGET_URL, {
        method: "GET",
        headers: rateLimitOn ? { "X-RateLimit-Enabled": "true" } : {},
      });
      const latency = Math.round(performance.now() - start);
      return { status: res.status, latency };
    } catch {
      return { status: 0, latency: Math.round(performance.now() - start) };
    }
  }, [rateLimitOn]);

  const startFlood = useCallback(() => {
    setFlooding(true);
    setStats({ success: 0, blocked: 0, totalLatency: 0, requestCount: 0 });
    abortRef.current = false;

    const runWave = async () => {
      const promises = Array.from({ length: FLOOD_CONCURRENCY }, () => runOneRequest());
      const results = await Promise.all(promises);
      if (abortRef.current) return;

      setStats((prev) => {
        let success = prev.success;
        let blocked = prev.blocked;
        let totalLatency = prev.totalLatency;
        let requestCount = prev.requestCount;
        results.forEach(({ status, latency }) => {
          requestCount++;
          totalLatency += latency;
          if (status === 200) success++;
          else if (status === 429) blocked++;
        });

        return {
          success,
          blocked,
          totalLatency,
          requestCount,
        };
      });
    };

    intervalRef.current = setInterval(() => {
      if (abortRef.current) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;
        setFlooding(false);
        return;
      }
      runWave();
    }, FLOOD_INTERVAL_MS);

    timeoutRef.current = setTimeout(() => {
      abortRef.current = true;
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
      timeoutRef.current = null;
      setFlooding(false);
    }, 8000);
  }, [runOneRequest]);

  const stopFlood = useCallback(() => {
    abortRef.current = true;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setFlooding(false);
  }, []);

  const totalResponses = stats.success + stats.blocked;
  const successRate = totalResponses > 0 ? (stats.success / totalResponses) * 100 : 100;
  const avgLatency =
    stats.requestCount > 0 ? Math.round(stats.totalLatency / stats.requestCount) : 0;
  const health =
    totalResponses === 0
      ? 100
      : Math.min(100, successRate * 0.4 + Math.max(0, 60 - avgLatency /2) * 0.6);

  const healthColor =
    health >= HEALTH_GOOD_THRESHOLD
      ? "text-[#22c55e]"
      : health >= HEALTH_WARN_THRESHOLD
        ? "text-amber-400"
        : "text-red-400";

  return (
    <div className="space-y-6">
      <TheoryCard
        title="Simulação de DDoS e Rate Limiting"
        description="Um ataque de negação de serviço (DDoS) tenta sobrecarregar o servidor com muitas requisições. O rate limiting (como em um WAF) limita quantas requisições por segundo são aceitas; o excesso recebe HTTP 429 (Too Many Requests), protegendo o servidor."
      >
        <p className="text-sm text-zinc-400 mt-2">
          Clique em &quot;Iniciar flood&quot; para disparar muitas requisições contra uma rota fictícia.
          Sem proteção, o servidor atende todas (e a latência sobe). Ative o &quot;Rate limiting&quot; e
          rode de novo: parte das requisições será bloqueada (429) e o servidor se estabiliza.
        </p>
      </TheoryCard>

      {/* Controle: Rate limit (WAF) */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Defesa: Rate Limiting (WAF simulado)
          </CardTitle>
          <p className="text-sm text-zinc-400">
            Quando ativado, o servidor aceita no máximo ~15 requisições por segundo; o resto retorna 429.
          </p>
        </CardHeader>
        <CardContent>
          <label className="flex items-center gap-3 cursor-pointer">
            <span className="text-sm text-zinc-300">Rate limiting desativado</span>
            <button
              type="button"
              role="switch"
              aria-checked={rateLimitOn}
              onClick={() => setRateLimitOn((v) => !v)}
              className={`relative inline-flex h-7 w-12 shrink-0 rounded-full border border-zinc-600 transition-colors focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 ${
                rateLimitOn ? "bg-[#22c55e]/30 border-[#22c55e]/50" : "bg-zinc-800"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-6 w-6 rounded-full bg-zinc-400 shadow transition-transform ${
                  rateLimitOn ? "translate-x-5 bg-[#22c55e]" : "translate-x-0.5"
                }`}
              />
            </button>
            <span className="text-sm text-zinc-300">Rate limiting ativado</span>
          </label>
        </CardContent>
      </Card>

      {/* Ataque: Flood */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <ShieldAlert className="h-4 w-4" />
            Ataque: Flood de requisições
          </CardTitle>
          <p className="text-sm text-zinc-400">
            Dispara várias requisições em paralelo contra a rota simulada. Observe a saúde do servidor e a diferença com rate limit ligado/desligado.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {!flooding ? (
            <Button onClick={startFlood} className="gap-2">
              <Zap className="h-4 w-4" />
              Iniciar flood de requisições
            </Button>
          ) : (
            <Button variant="danger" onClick={stopFlood} className="gap-2">
              Parar flood
            </Button>
          )}

          {/* Saúde do servidor */}
          <div className="rounded-lg border border-zinc-700 bg-zinc-950 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm text-zinc-400">
              <Activity className="h-4 w-4" />
              Saúde do servidor (simulada)
            </div>
            <div className="h-4 w-full rounded-full bg-zinc-800 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  health >= HEALTH_GOOD_THRESHOLD
                    ? "bg-[#22c55e]"
                    : health >= HEALTH_WARN_THRESHOLD
                      ? "bg-amber-500"
                      : "bg-red-500"
                }`}
                style={{ width: `${Math.max(0, health)}%` }}
              />
            </div>
            <p className={`text-sm font-mono ${healthColor}`}>
              {totalResponses === 0
                ? "Aguardando requisições..."
                : `Saúde: ${Math.round(health)}% · Latência média: ${avgLatency} ms`}
            </p>
          </div>

          {/* Contadores */}
          <div className="grid grid-cols-2 gap-4 font-mono text-sm">
            <div className="rounded-lg border border-zinc-700 bg-zinc-900/50 p-3">
              <span className="text-zinc-500">Sucesso (200)</span>
              <p className="text-[#22c55e] text-lg mt-1">{stats.success}</p>
            </div>
            <div className="rounded-lg border border-zinc-700 bg-zinc-900/50 p-3">
              <span className="text-zinc-500">Bloqueadas (429)</span>
              <p className="text-amber-400 text-lg mt-1">{stats.blocked}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
