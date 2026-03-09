import { DDoSSimulator } from "@/components/tools/DDoSSimulator/DDoSSimulator";

/**
 * Página do simulador de DDoS e Rate Limiting.
 */
export default function DDoSPage() {
  return (
    <div className="p-6 md:p-8">
      <header className="mb-8">
        <h1 className="font-mono text-2xl font-bold text-zinc-100">
          Simulação de DDoS e Rate Limiting
        </h1>
        <p className="mt-1 text-zinc-400">
          Flood de requisições e defesa com rate limiting (WAF simulado).
        </p>
      </header>
      <DDoSSimulator />
    </div>
  );
}
