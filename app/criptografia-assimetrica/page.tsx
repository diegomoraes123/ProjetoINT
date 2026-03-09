import { AsymmetricCrypto } from "@/components/tools/AsymmetricCrypto/AsymmetricCrypto";

/**
 * Página do módulo Criptografia Assimétrica (RSA).
 * Geração de par de chaves, criptografia com chave pública e descriptografia com chave privada.
 */
export default function CriptografiaAssimetricaPage() {
  return (
    <div className="p-6 md:p-8">
      <header className="mb-8">
        <h1 className="font-mono text-2xl font-bold text-zinc-100">
          Criptografia Assimétrica (RSA)
        </h1>
        <p className="mt-1 text-zinc-400">
          Par de chaves pública/privada e troca segura de mensagens (RSA 2048, OAEP).
        </p>
      </header>
      <AsymmetricCrypto />
    </div>
  );
}
