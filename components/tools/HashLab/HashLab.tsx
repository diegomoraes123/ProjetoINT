"use client";

import { useState, useCallback, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Input";
import { TheoryCard } from "../TheoryCard";

/** Resultado dos hashes retornado pela API */
interface HashResult {
  md5: string;
  sha1: string;
  sha256: string;
}

/** Texto de exemplo para demonstrar o efeito avalanche (alterar 1 caractere) */
const AVALANCHE_EXAMPLE = "The quick brown fox jumps over the lazy dog";
const AVALANCHE_ALTERED = "The quick brown fox jumps over the lazy doG";

/**
 * Laboratório de Hashes: input em tempo real e exibição de MD5, SHA-1 e SHA-256.
 * Foco didático: efeito avalanche (mudança mínima altera o hash por completo).
 */
export function HashLab() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<HashResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAvalanche, setShowAvalanche] = useState(false);
  const [avalancheOriginal, setAvalancheOriginal] = useState<HashResult | null>(null);
  const [avalancheAltered, setAvalancheAltered] = useState<HashResult | null>(null);

  const fetchHashes = useCallback(async (text: string) => {
    if (text === "") {
      setResult(null);
      setError(null);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/hash", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) throw new Error("Falha ao calcular hashes");
      const data: HashResult = await res.json();
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro desconhecido");
      setResult(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounce: atualiza hashes ~300ms após o usuário parar de digitar
  useEffect(() => {
    const t = setTimeout(() => fetchHashes(input), 300);
    return () => clearTimeout(t);
  }, [input, fetchHashes]);

  const runAvalancheDemo = useCallback(async () => {
    setShowAvalanche(true);
    setLoading(true);
    try {
      const [res1, res2] = await Promise.all([
        fetch("/api/hash", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: AVALANCHE_EXAMPLE }),
        }),
        fetch("/api/hash", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: AVALANCHE_ALTERED }),
        }),
      ]);
      if (!res1.ok || !res2.ok) throw new Error("Falha na demonstração");
      const [data1, data2]: HashResult[] = await Promise.all([
        res1.json(),
        res2.json(),
      ]);
      setAvalancheOriginal(data1);
      setAvalancheAltered(data2);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro na demonstração");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="space-y-6">
      <TheoryCard
        title="O que são funções de hash?"
        description="Funções de hash produzem uma 'impressão digital' de tamanho fixo a partir de qualquer entrada. São unidirecionais (não dá para recuperar o texto original) e determinísticas (mesma entrada = mesmo hash). Pequenas alterações na entrada geram hashes completamente diferentes — isso é o Efeito Avalanche."
      >
        <p className="text-sm text-zinc-400 mt-2">
          Aqui você pode digitar um texto e ver em tempo real os hashes MD5, SHA-1 e SHA-256.
          Use o botão abaixo para ver o efeito avalanche: uma única letra alterada (d → G) muda todo o resultado.
        </p>
      </TheoryCard>

      {/* Demonstração do Efeito Avalanche */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Efeito Avalanche</CardTitle>
          <p className="text-sm text-zinc-400">
            Compare os hashes de duas frases que diferem em apenas um caractere.
          </p>
        </CardHeader>
        <CardContent className="space-y-3">
          <button
            type="button"
            onClick={runAvalancheDemo}
            disabled={loading}
            className="rounded-lg border border-[#22c55e]/60 bg-[#22c55e]/10 px-4 py-2 text-sm font-medium text-[#22c55e] hover:bg-[#22c55e]/20 disabled:opacity-50"
          >
            {loading ? "Calculando…" : "Executar demonstração"}
          </button>
          {showAvalanche && avalancheOriginal && avalancheAltered && (
            <div className="grid gap-4 rounded-lg border border-zinc-700 bg-zinc-900/50 p-4 font-mono text-xs">
              <div>
                <p className="text-zinc-500 mb-1">Original: &quot;...lazy dog&quot;</p>
                <p className="text-zinc-300 break-all">MD5: {avalancheOriginal.md5}</p>
                <p className="text-zinc-300 break-all">SHA-1: {avalancheOriginal.sha1}</p>
                <p className="text-zinc-300 break-all">SHA-256: {avalancheOriginal.sha256}</p>
              </div>
              <div>
                <p className="text-zinc-500 mb-1">Uma letra diferente: &quot;...lazy doG&quot;</p>
                <p className="text-red-400/90 break-all">MD5: {avalancheAltered.md5}</p>
                <p className="text-red-400/90 break-all">SHA-1: {avalancheAltered.sha1}</p>
                <p className="text-red-400/90 break-all">SHA-256: {avalancheAltered.sha256}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Input e resultado em tempo real */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Calcular hashes em tempo real</CardTitle>
          <p className="text-sm text-zinc-400">
            Digite ou cole um texto; os hashes serão atualizados automaticamente.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Digite ou cole o texto aqui..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[100px]"
          />
          {error && (
            <p className="text-sm text-red-400" role="alert">
              {error}
            </p>
          )}
          {loading && input !== "" && (
            <p className="text-sm text-zinc-500">Calculando...</p>
          )}
          {result && !loading && (
            <div className="space-y-2 rounded-lg border border-zinc-700 bg-zinc-950 p-4 font-mono text-sm">
              <div>
                <span className="text-zinc-500">MD5: </span>
                <span className="text-[#22c55e] break-all">{result.md5}</span>
              </div>
              <div>
                <span className="text-zinc-500">SHA-1: </span>
                <span className="text-[#22c55e] break-all">{result.sha1}</span>
              </div>
              <div>
                <span className="text-zinc-500">SHA-256: </span>
                <span className="text-[#22c55e] break-all">{result.sha256}</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
