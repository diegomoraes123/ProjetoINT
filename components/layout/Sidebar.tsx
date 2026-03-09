"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Key,
  KeyRound,
  Hash,
  ShieldAlert,
  Network,
  FlaskConical,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Navegação principal do Lab do Iuri.
 * Links para as 5 ferramentas: Criptografia Simétrica, Assimétrica, Hashes, DDoS, Redes.
 */
const navItems = [
  { href: "/criptografia-simetrica", label: "Criptografia Simétrica", icon: Key },
  { href: "/criptografia-assimetrica", label: "Criptografia Assimétrica", icon: KeyRound },
  { href: "/hashes", label: "Hashes", icon: Hash },
  { href: "/ddos", label: "Simulação de DDoS", icon: ShieldAlert },
  { href: "/redes", label: "Redes Básicas", icon: Network },
] as const;

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 flex-col border-r border-zinc-800 bg-zinc-950/80">
      {/* Logo / Título */}
      <div className="flex h-16 items-center gap-2 border-b border-zinc-800 px-4">
        <FlaskConical className="h-7 w-7 text-[#22c55e]" aria-hidden />
        <span className="font-mono text-lg font-semibold text-zinc-100">
          Lab do Iuri
        </span>
      </div>

      <nav className="flex-1 space-y-0.5 p-3">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-[#22c55e]/15 text-[#22c55e]"
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-zinc-800 p-3">
        <p className="text-xs text-zinc-500 font-mono">
          Ambiente didático de testes
        </p>
      </div>
    </aside>
  );
}
