import { HashLab } from "@/components/tools/HashLab/HashLab";

/**
 * Página do Laboratório de Hashes.
 * Renderiza o componente HashLab dentro da área de conteúdo do dashboard.
 */
export default function HashesPage() {
  return (
    <div className="p-6 md:p-8">
      <header className="mb-8">
        <h1 className="font-mono text-2xl font-bold text-zinc-100">
          Laboratório de Hashes
        </h1>
        <p className="mt-1 text-zinc-400">
          MD5, SHA-1 e SHA-256 em tempo real — explore o efeito avalanche.
        </p>
      </header>
      <HashLab />
    </div>
  );
}
