import { SymmetricCrypto } from "@/components/tools/SymmetricCrypto/SymmetricCrypto";

/**
 * Página do módulo Criptografia Simétrica (AES-256-GCM).
 * Permite criptografar/descriptografar com chave secreta; exibe erro se a chave for alterada na descriptografia.
 */
export default function CriptografiaSimetricaPage() {
  return (
    <div className="p-6 md:p-8">
      <header className="mb-8">
        <h1 className="font-mono text-2xl font-bold text-zinc-100">
          Criptografia Simétrica (AES)
        </h1>
        <p className="mt-1 text-zinc-400">
          Cifrar e decifrar mensagens com uma chave secreta (AES-256-GCM).
        </p>
      </header>
      <SymmetricCrypto />
    </div>
  );
}
