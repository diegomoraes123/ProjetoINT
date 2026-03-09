"use client";

import { Sidebar } from "./Sidebar";

/**
 * Layout do dashboard: Sidebar fixa + área de conteúdo fluida.
 * Usado no layout raiz da aplicação para todas as páginas do lab.
 */
export function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#0a0a0b]">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
