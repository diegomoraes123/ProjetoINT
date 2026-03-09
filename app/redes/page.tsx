import { NetworksBasics } from "@/components/tools/NetworksBasics/NetworksBasics";

/**
 * Página Básico de Redes: modelo TCP/IP, Enlace/Ethernet, IPv4 vs IPv6, TCP vs UDP, IP Spoofing.
 */
export default function RedesPage() {
  return (
    <div className="p-6 md:p-8">
      <header className="mb-8">
        <h1 className="font-mono text-2xl font-bold text-zinc-100">
          Básico de Redes
        </h1>
        <p className="mt-1 text-zinc-400">
          Modelo TCP/IP, camada de enlace, IPv4/IPv6, transporte (TCP/UDP) e IP Spoofing.
        </p>
      </header>
      <NetworksBasics />
    </div>
  );
}
