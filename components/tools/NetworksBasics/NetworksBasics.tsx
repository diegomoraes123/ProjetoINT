"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { TheoryCard } from "../TheoryCard";
import {
  Layers,
  Cpu,
  Radio,
  Globe,
  Network,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

/** Exemplos por camada do TCP/IP */
const LAYER_EXAMPLES: Record<string, string[]> = {
  aplicacao: ["HTTP", "HTTPS", "DNS", "FTP", "SMTP", "SSH"],
  transporte: ["TCP", "UDP"],
  rede: ["IPv4", "IPv6", "ICMP"],
  enlace: ["Ethernet", "Wi-Fi (802.11)", "MAC"],
};

/**
 * Analisa um endereço MAC e retorna o tipo (Unicast/Multicast/Broadcast).
 * Regra: primeiro byte par = Unicast, ímpar = Multicast. FF:FF:FF:FF:FF:FF = Broadcast.
 */
function analyzeMac(input: string): {
  normalized: string;
  type: "unicast" | "multicast" | "broadcast" | null;
  error?: string;
} {
  const cleaned = input.trim().toUpperCase().replace(/[-:.\s]/g, "");
  if (cleaned.length !== 12) {
    if (cleaned.length > 0)
      return {
        normalized: input.trim(),
        type: null,
        error: "MAC deve ter 12 caracteres hexadecimais (ex: AA:BB:CC:DD:EE:FF).",
      };
    return { normalized: "", type: null };
  }
  if (!/^[0-9A-F]{12}$/.test(cleaned)) {
    return {
      normalized: input.trim(),
      type: null,
      error: "Use apenas dígitos hexadecimais (0-9, A-F).",
    };
  }
  const firstByte = parseInt(cleaned.slice(0, 2), 16);
  if (cleaned === "FFFFFFFFFFFF")
    return {
      normalized: cleaned.replace(/(.{2})/g, "$1:").slice(0, -1),
      type: "broadcast",
    };
  // Par (LSB 0) = Unicast; ímpar (LSB 1) = Multicast
  const type = firstByte % 2 === 0 ? "unicast" : "multicast";
  const normalized = cleaned.replace(/(.{2})/g, "$1:").slice(0, -1);
  return { normalized, type };
}

export function NetworksBasics() {
  const [expandedLayer, setExpandedLayer] = useState<string | null>(null);
  const [macInput, setMacInput] = useState("");
  const macResult = analyzeMac(macInput);

  return (
    <div className="space-y-8">
      {/* 1. Modelo TCP/IP */}
      <TheoryCard
        title="1. O Modelo TCP/IP"
        description="O modelo TCP/IP é dividido em camadas: Aplicação, Transporte, Rede e Enlace. A camada física (conversão de bits em sinais elétricos) existe na prática, mas tecnicamente não faz parte do modelo TCP/IP puro — ela fica abaixo da camada de Enlace."
      >
        <p className="text-sm text-zinc-400 mt-2">
          Clique em cada camada para ver exemplos de protocolos ou tecnologias.
        </p>
      </TheoryCard>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Layers className="h-4 w-4" />
            As 4 camadas principais
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {[
            {
              id: "aplicacao",
              label: "Aplicação",
              icon: Cpu,
              color: "border-l-4 border-emerald-500 bg-emerald-950/30",
            },
            {
              id: "transporte",
              label: "Transporte",
              icon: Radio,
              color: "border-l-4 border-blue-500 bg-blue-950/30",
            },
            {
              id: "rede",
              label: "Rede",
              icon: Globe,
              color: "border-l-4 border-amber-500 bg-amber-950/30",
            },
            {
              id: "enlace",
              label: "Enlace",
              icon: Network,
              color: "border-l-4 border-violet-500 bg-violet-950/30",
            },
          ].map(({ id, label, icon: Icon, color }) => (
            <div
              key={id}
              className={cn(
                "border-b border-zinc-800 last:border-b-0",
                expandedLayer === id && color
              )}
            >
              <button
                type="button"
                onClick={() => setExpandedLayer(expandedLayer === id ? null : id)}
                className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-zinc-800/50 transition-colors"
              >
                <span className="flex items-center gap-2 font-medium text-zinc-200">
                  <Icon className="h-4 w-4 text-zinc-400" />
                  {label}
                </span>
                {expandedLayer === id ? (
                  <ChevronUp className="h-4 w-4 text-zinc-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-zinc-400" />
                )}
              </button>
              {expandedLayer === id && (
                <div className="px-4 pb-3 pt-0">
                  <p className="text-sm text-zinc-400 mb-2">Exemplos:</p>
                  <div className="flex flex-wrap gap-2">
                    {LAYER_EXAMPLES[id]?.map((ex) => (
                      <span
                        key={ex}
                        className="rounded-md bg-zinc-800 px-2.5 py-1 font-mono text-sm text-[#22c55e]"
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* 2. Camada de Enlace e Ethernet */}
      <TheoryCard
        title="2. Camada de Enlace e Ethernet"
        description="O endereço MAC tem 48 bits (6 bytes), geralmente exibido em hex (ex: AA:BB:CC:DD:EE:FF). Os 3 primeiros bytes (OUI) indicam o fabricante. Quanto ao tipo de endereçamento: Unicast (apenas um destino), Multicast (vários destinatários) e Broadcast (todos na rede). Quadros Ethernet padrão suportam no máximo 1500 octetos de dados (MTU) para minimizar colisões."
      />

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Network className="h-4 w-4" />
            Analisador de endereço MAC
          </CardTitle>
          <p className="text-sm text-zinc-400">
            Digite um MAC (ex: AA:BB:CC:DD:EE:FF). O primeiro byte define o tipo: par = Unicast, ímpar = Multicast. FF:FF:FF:FF:FF:FF = Broadcast.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Endereço MAC
            </label>
            <Input
              placeholder="AA:BB:CC:DD:EE:FF ou AABBCCDDEEFF"
              value={macInput}
              onChange={(e) => setMacInput(e.target.value)}
              className="font-mono"
            />
          </div>
          {macInput.trim() && (
            <div className="rounded-lg border border-zinc-700 bg-zinc-950 p-4 font-mono text-sm">
              {macResult.error ? (
                <p className="text-amber-400">{macResult.error}</p>
              ) : (
                <>
                  <p className="text-zinc-500 mb-1">Normalizado: {macResult.normalized}</p>
                  <p className="flex items-center gap-2">
                    Tipo:
                    {macResult.type === "unicast" && (
                      <span className="text-[#22c55e]">Unicast (primeiro byte par)</span>
                    )}
                    {macResult.type === "multicast" && (
                      <span className="text-amber-400">Multicast (primeiro byte ímpar)</span>
                    )}
                    {macResult.type === "broadcast" && (
                      <span className="text-red-400">Broadcast (FF:FF:FF:FF:FF:FF)</span>
                    )}
                  </p>
                </>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* 3. Camada de Rede: IPv4 vs IPv6 */}
      <TheoryCard
        title="3. Camada de Rede: IPv4 vs IPv6"
        description="A camada de rede é responsável pelo roteamento (como os pacotes chegam ao destino)."
      >
        <div className="space-y-4 mt-3 text-sm text-zinc-400">
          <div>
            <p className="font-medium text-zinc-300 mb-1">IPv4</p>
            <p>
              Usa 32 bits, formato decimal (ex: 192.168.0.10). Diferencie IPs públicos (únicos na internet) de privados (uso em rede local; faixas como 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 — não roteáveis na internet).
            </p>
          </div>
          <div>
            <p className="font-medium text-zinc-300 mb-1">IPv6</p>
            <p>
              Criado pela escassez de endereços IPv4, com melhor segurança e desempenho. Usa 128 bits e formato hexadecimal. Possui Anycast (envio para o nó mais próximo/disponível do grupo), mas não possui Broadcast nativo.
            </p>
          </div>
        </div>
      </TheoryCard>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Resumo IPv4 vs IPv6</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-zinc-700">
                  <th className="py-2 pr-4 text-zinc-400 font-medium">Aspecto</th>
                  <th className="py-2 pr-4 text-zinc-400 font-medium">IPv4</th>
                  <th className="py-2 text-zinc-400 font-medium">IPv6</th>
                </tr>
              </thead>
              <tbody className="text-zinc-300">
                <tr className="border-b border-zinc-800">
                  <td className="py-2 pr-4">Tamanho</td>
                  <td className="py-2 pr-4">32 bits</td>
                  <td className="py-2">128 bits</td>
                </tr>
                <tr className="border-b border-zinc-800">
                  <td className="py-2 pr-4">Formato</td>
                  <td className="py-2 pr-4">Decimal (ex: 192.168.0.1)</td>
                  <td className="py-2">Hexadecimal (ex: 2001:db8::1)</td>
                </tr>
                <tr className="border-b border-zinc-800">
                  <td className="py-2 pr-4">Broadcast</td>
                  <td className="py-2 pr-4">Sim</td>
                  <td className="py-2">Não (usa multicast)</td>
                </tr>
                <tr className="border-b border-zinc-800">
                  <td className="py-2 pr-4">Anycast</td>
                  <td className="py-2 pr-4">Não nativo</td>
                  <td className="py-2">Sim</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* 4. Camada de Transporte: TCP vs UDP */}
      <TheoryCard
        title="4. Camada de Transporte: TCP vs UDP"
        description="As portas (16 bits, de 0 a 65535) designam processos em um host. UDP (User Datagram Protocol) é não confiável, mais rápido e econômico: não garante recebimento nem ordem; ideal para DNS e VoIP (onde atraso é pior que perda). TCP (Transmission Control Protocol) é confiável: garante entrega e ordem; exige mais pacotes de controle (handshake). O cliente inicia a conexão (porta ativa); o servidor espera conexões (porta passiva)."
      />

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Comparação TCP vs UDP</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-zinc-700">
                  <th className="py-2 pr-4 text-zinc-400 font-medium">Característica</th>
                  <th className="py-2 pr-4 text-[#22c55e] font-medium">TCP</th>
                  <th className="py-2 text-amber-400 font-medium">UDP</th>
                </tr>
              </thead>
              <tbody className="text-zinc-300">
                <tr className="border-b border-zinc-800">
                  <td className="py-2 pr-4">Confiabilidade</td>
                  <td className="py-2 pr-4">Confiável (entrega e ordem)</td>
                  <td className="py-2">Não confiável</td>
                </tr>
                <tr className="border-b border-zinc-800">
                  <td className="py-2 pr-4">Conexão</td>
                  <td className="py-2 pr-4">Orientado à conexão (handshake)</td>
                  <td className="py-2">Sem conexão</td>
                </tr>
                <tr className="border-b border-zinc-800">
                  <td className="py-2 pr-4">Overhead</td>
                  <td className="py-2 pr-4">Maior (mais pacotes de controle)</td>
                  <td className="py-2">Menor</td>
                </tr>
                <tr className="border-b border-zinc-800">
                  <td className="py-2 pr-4">Uso típico</td>
                  <td className="py-2 pr-4">HTTP, HTTPS, SSH, e-mail</td>
                  <td className="py-2">DNS, VoIP, streaming, jogos</td>
                </tr>
                <tr className="border-b border-zinc-800">
                  <td className="py-2 pr-4">Papel</td>
                  <td className="py-2 pr-4">Cliente inicia (porta ativa); servidor espera (porta passiva)</td>
                  <td className="py-2">Ambos podem enviar sem estabelecer conexão</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* 5. IP Spoofing */}
      <TheoryCard
        title="5. Conceito de Segurança: IP Spoofing"
        description="IP Spoofing é um ataque em que o atacante altera o cabeçalho do pacote IP, colocando um endereço de origem falso para se passar por outro equipamento na rede. Assim, a vítima ou os sistemas intermediários podem acreditar que o pacote veio de um host confiável, facilitando ataques de negação de serviço (DDoS), bypass de filtros ou sequestro de sessão. A defesa inclui filtros anti-spoofing (pacotes com IP de origem “interno” não devem entrar pela borda da rede) e uso de autenticação que não dependa apenas do IP."
      >
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-950/20 p-3">
          <ShieldAlert className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
          <p className="text-sm text-zinc-400">
            Em redes modernas, medidas como filtragem na borda (BCP 38) e validação em camadas superiores (TLS, autenticação) reduzem o impacto do IP spoofing, mas o conceito continua relevante para entender ataques e desenhar defesas.
          </p>
        </div>
      </TheoryCard>
    </div>
  );
}
