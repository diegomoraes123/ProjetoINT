"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { BookOpen } from "lucide-react";

/**
 * Cartão de teoria reutilizável para o topo de cada mini-aplicação.
 * Explica didaticamente o conceito antes da ferramenta prática.
 */
interface TheoryCardProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function TheoryCard({ title, description, children }: TheoryCardProps) {
  return (
    <Card className="mb-6 border-[#22c55e]/20">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-[#22c55e]" aria-hidden />
          <CardTitle>{title}</CardTitle>
        </div>
        <CardDescription className="text-zinc-400">
          {description}
        </CardDescription>
      </CardHeader>
      {children ? <CardContent className="pt-0">{children}</CardContent> : null}
    </Card>
  );
}
