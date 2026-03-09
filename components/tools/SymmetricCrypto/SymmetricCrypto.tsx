"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { TheoryCard } from "../TheoryCard";
import { Lock, Unlock, Copy, Check, AlertCircle } from "lucide-react";

/**
 * Módulo de Criptografia Simétrica (AES-256-GCM).
 * - Input: mensagem + chave secreta
 * - Ações: Criptografar e Descriptografar
 * - Output: texto cifrado (base64) ou mensagem original; erro se a chave for diferente na descriptografia
 */
export function SymmetricCrypto() {
  const [message, setMessage] = useState("");
  const [key, setKey] = useState("");
  const [ciphertext, setCiphertext] = useState("");
  const [decrypted, setDecrypted] = useState("");
  const [encryptLoading, setEncryptLoading] = useState(false);
  const [decryptLoading, setDecryptLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const callEncrypt = async () => {
    setError(null);
    setDecrypted("");
    if (!key.trim()) {
      setError("Digite a chave secreta.");
      return;
    }
    setEncryptLoading(true);
    try {
      const res = await fetch("/api/crypto/symmetric/encrypt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, key }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Erro ao criptografar.");
        setCiphertext("");
        return;
      }
      setCiphertext(data.ciphertext ?? "");
    } catch (e) {
      setError("Falha na requisição. Tente novamente.");
      setCiphertext("");
    } finally {
      setEncryptLoading(false);
    }
  };

  const callDecrypt = async () => {
    setError(null);
    setDecrypted("");
    if (!key.trim()) {
      setError("Digite a chave secreta.");
      return;
    }
    if (!ciphertext.trim()) {
      setError("Não há texto cifrado para descriptografar. Criptografe primeiro ou cole um cifrado.");
      return;
    }
    setDecryptLoading(true);
    try {
      const res = await fetch("/api/crypto/symmetric/decrypt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ciphertext, key }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Erro ao descriptografar.");
        setDecrypted("");
        return;
      }
      setDecrypted(data.message ?? "");
    } catch (e) {
      setError("Falha na requisição. Tente novamente.");
      setDecrypted("");
    } finally {
      setDecryptLoading(false);
    }
  };

  const copyCiphertext = () => {
    if (!ciphertext) return;
    navigator.clipboard.writeText(ciphertext);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <TheoryCard
        title="Criptografia simétrica (AES)"
        description="Na criptografia simétrica, a mesma chave é usada para cifrar e decifrar. Quem conhece a chave pode criptografar e descriptografar. O algoritmo usado aqui é o AES-256-GCM: AES com chave de 256 bits em modo GCM (autenticado), que além de confidencialidade garante integridade (qualquer alteração no cifrado é detectada)."
      >
        <p className="text-sm text-zinc-400 mt-2">
          Digite uma mensagem e uma chave secreta. Ao criptografar, você verá o texto cifrado em base64.
          Ao descriptografar, use exatamente a mesma chave; se alterar a chave, ocorrerá erro — isso ilustra
          que a chave é o &quot;segredo&quot; que protege a mensagem.
        </p>
      </TheoryCard>

      {/* Bloco: Criptografar */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Lock className="h-4 w-4" />
            Criptografar
          </CardTitle>
          <p className="text-sm text-zinc-400">
            Mensagem em texto claro e chave secreta. A chave é derivada internamente para 256 bits (SHA-256).
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Mensagem original
            </label>
            <Textarea
              placeholder="Digite a mensagem que deseja criptografar..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Chave secreta
            </label>
            <Input
              type="text"
              placeholder="Sua chave (qualquer texto)"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              aria-label="Chave secreta"
            />
          </div>
          <Button
            onClick={callEncrypt}
            disabled={encryptLoading}
          >
            {encryptLoading ? "Criptografando…" : "Criptografar"}
          </Button>
          {ciphertext && (
            <div className="rounded-lg border border-zinc-700 bg-zinc-950 p-4">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-sm text-zinc-500">Texto cifrado (base64)</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyCiphertext}
                  className="gap-1"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copiado" : "Copiar"}
                </Button>
              </div>
              <pre className="font-mono text-xs text-[#22c55e] break-all whitespace-pre-wrap">
                {ciphertext}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Bloco: Descriptografar */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Unlock className="h-4 w-4" />
            Descriptografar
          </CardTitle>
          <p className="text-sm text-zinc-400">
            Use o mesmo texto cifrado (gerado acima ou colado) e a mesma chave. Se alterar a chave, verá erro.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Texto cifrado (base64)
            </label>
            <Textarea
              placeholder="Cole aqui o texto cifrado ou use o resultado da criptografia acima"
              value={ciphertext}
              onChange={(e) => setCiphertext(e.target.value)}
              className="min-h-[80px] font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Chave secreta (deve ser a mesma usada na criptografia)
            </label>
            <Input
              type="text"
              placeholder="Mesma chave usada para criptografar"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              aria-label="Chave para descriptografia"
            />
          </div>
          <Button
            variant="outline"
            onClick={callDecrypt}
            disabled={decryptLoading}
          >
            {decryptLoading ? "Descriptografando…" : "Descriptografar"}
          </Button>
          {decrypted && (
            <div className="rounded-lg border border-zinc-700 bg-zinc-950 p-4">
              <span className="text-sm text-zinc-500 block mb-1">Mensagem recuperada</span>
              <pre className="font-mono text-sm text-zinc-100 whitespace-pre-wrap break-words">
                {decrypted}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Mensagem de erro global (ex.: chave incorreta) */}
      {error && (
        <div
          className="flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-950/30 p-4 text-red-300"
          role="alert"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <p className="text-sm">{error}</p>
        </div>
      )}
    </div>
  );
}
