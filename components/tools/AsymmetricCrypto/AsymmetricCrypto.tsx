"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { TheoryCard } from "../TheoryCard";
import {
  KeyRound,
  Lock,
  Unlock,
  Copy,
  Check,
  AlertCircle,
  Key,
} from "lucide-react";

/**
 * Módulo de Criptografia Assimétrica (RSA).
 * - Gerar par de chaves (pública/privada)
 * - Criptografar mensagem com chave pública
 * - Descriptografar com chave privada
 * Mensagem limitada a ~180 caracteres (limite do RSA 2048 com OAEP).
 */
export function AsymmetricCrypto() {
  const [publicKey, setPublicKey] = useState("");
  const [privateKey, setPrivateKey] = useState("");
  const [message, setMessage] = useState("");
  const [ciphertext, setCiphertext] = useState("");
  const [decrypted, setDecrypted] = useState("");
  const [keysLoading, setKeysLoading] = useState(false);
  const [encryptLoading, setEncryptLoading] = useState(false);
  const [decryptLoading, setDecryptLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedPub, setCopiedPub] = useState(false);
  const [copiedPriv, setCopiedPriv] = useState(false);

  const generateKeys = async () => {
    setError(null);
    setKeysLoading(true);
    try {
      const res = await fetch("/api/crypto/asymmetric/keys", {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Erro ao gerar chaves.");
        return;
      }
      setPublicKey(data.publicKey ?? "");
      setPrivateKey(data.privateKey ?? "");
      setCiphertext("");
      setDecrypted("");
    } catch (e) {
      setError("Falha na requisição. Tente novamente.");
    } finally {
      setKeysLoading(false);
    }
  };

  const callEncrypt = async () => {
    setError(null);
    setDecrypted("");
    if (!publicKey.trim()) {
      setError("Gere um par de chaves ou cole a chave pública.");
      return;
    }
    setEncryptLoading(true);
    try {
      const res = await fetch("/api/crypto/asymmetric/encrypt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, publicKey }),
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
    if (!privateKey.trim()) {
      setError("Cole a chave privada do par usado na criptografia.");
      return;
    }
    if (!ciphertext.trim()) {
      setError("Não há texto cifrado. Criptografe primeiro ou cole um cifrado.");
      return;
    }
    setDecryptLoading(true);
    try {
      const res = await fetch("/api/crypto/asymmetric/decrypt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ciphertext, privateKey }),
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

  const copyKey = (key: string, which: "pub" | "priv") => {
    if (!key) return;
    navigator.clipboard.writeText(key);
    if (which === "pub") {
      setCopiedPub(true);
      setTimeout(() => setCopiedPub(false), 2000);
    } else {
      setCopiedPriv(true);
      setTimeout(() => setCopiedPriv(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <TheoryCard
        title="Criptografia assimétrica (RSA)"
        description="Na criptografia assimétrica existem duas chaves: uma pública (pode ser compartilhada) e uma privada (secreta). O que é criptografado com a chave pública só pode ser descriptografado com a chave privada correspondente. Assim, qualquer um pode cifrar uma mensagem para você usando sua chave pública, mas só você, com a chave privada, consegue ler."
      >
        <p className="text-sm text-zinc-400 mt-2">
          Aqui usamos RSA 2048 bits com padding OAEP (SHA-256). Por limitação do RSA, a mensagem
          a criptografar deve ser curta (até ~180 caracteres). Gere um par de chaves, depois
          criptografe com a chave pública e descriptografe com a chave privada.
        </p>
      </TheoryCard>

      {/* 1. Gerar par de chaves */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <KeyRound className="h-4 w-4" />
            Par de chaves
          </CardTitle>
          <p className="text-sm text-zinc-400">
            Gere um novo par RSA (pública e privada). A chave pública pode ser compartilhada;
            a privada deve ser mantida em segredo.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={generateKeys} disabled={keysLoading}>
            {keysLoading ? "Gerando…" : "Gerar par de chaves"}
          </Button>
          {publicKey && (
            <>
              <div className="rounded-lg border border-zinc-700 bg-zinc-950 p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm text-zinc-500 flex items-center gap-1">
                    <Key className="h-3.5 w-3.5" /> Chave pública (PEM)
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyKey(publicKey, "pub")}
                    className="gap-1"
                  >
                    {copiedPub ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedPub ? "Copiado" : "Copiar"}
                  </Button>
                </div>
                <textarea
                  readOnly
                  value={publicKey}
                  className="w-full min-h-[100px] rounded bg-zinc-900 border border-zinc-700 px-3 py-2 font-mono text-xs text-[#22c55e] resize-y"
                  aria-label="Chave pública"
                />
              </div>
              <div className="rounded-lg border border-zinc-700 bg-zinc-950 p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm text-zinc-500 flex items-center gap-1">
                    <Lock className="h-3.5 w-3.5" /> Chave privada (PEM) — mantenha em segredo
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyKey(privateKey, "priv")}
                    className="gap-1"
                  >
                    {copiedPriv ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedPriv ? "Copiado" : "Copiar"}
                  </Button>
                </div>
                <textarea
                  readOnly
                  value={privateKey}
                  className="w-full min-h-[120px] rounded bg-zinc-900 border border-zinc-700 px-3 py-2 font-mono text-xs text-amber-400/90 resize-y"
                  aria-label="Chave privada"
                />
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* 2. Criptografar com chave pública */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Lock className="h-4 w-4" />
            Criptografar com a chave pública
          </CardTitle>
          <p className="text-sm text-zinc-400">
            Digite uma mensagem curta (até ~180 caracteres) e use a chave pública acima.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Mensagem (máx. ~180 caracteres)
            </label>
            <Textarea
              placeholder="Digite a mensagem a criptografar..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="min-h-[80px]"
              maxLength={200}
            />
          </div>
          <Button onClick={callEncrypt} disabled={encryptLoading || !publicKey.trim()}>
            {encryptLoading ? "Criptografando…" : "Criptografar"}
          </Button>
          {ciphertext && (
            <div className="rounded-lg border border-zinc-700 bg-zinc-950 p-4">
              <span className="text-sm text-zinc-500 block mb-1">Texto cifrado (base64)</span>
              <pre className="font-mono text-xs text-[#22c55e] break-all whitespace-pre-wrap">
                {ciphertext}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 3. Descriptografar com chave privada */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Unlock className="h-4 w-4" />
            Descriptografar com a chave privada
          </CardTitle>
          <p className="text-sm text-zinc-400">
            Use o texto cifrado (gerado acima ou colado) e a chave privada do mesmo par.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Texto cifrado (base64)
            </label>
            <Textarea
              placeholder="Cole o texto cifrado ou use o resultado da criptografia"
              value={ciphertext}
              onChange={(e) => setCiphertext(e.target.value)}
              className="min-h-[80px] font-mono text-sm"
            />
          </div>
          <Button
            variant="outline"
            onClick={callDecrypt}
            disabled={decryptLoading || !privateKey.trim()}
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
