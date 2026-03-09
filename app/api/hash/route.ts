import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

/**
 * API Route: cálculo de hashes (MD5, SHA-1, SHA-256).
 * Utiliza o módulo crypto nativo do Node.js.
 * Uso: POST /api/hash com body { "text": string }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const text = typeof body?.text === "string" ? body.text : "";

    // Codifica o texto como UTF-8 para consistência
    const buffer = Buffer.from(text, "utf8");

    const md5 = crypto.createHash("md5").update(buffer).digest("hex");
    const sha1 = crypto.createHash("sha1").update(buffer).digest("hex");
    const sha256 = crypto.createHash("sha256").update(buffer).digest("hex");

    return NextResponse.json({ md5, sha1, sha256 });
  } catch (e) {
    console.error("[api/hash]", e);
    return NextResponse.json(
      { error: "Erro ao calcular hashes" },
      { status: 500 }
    );
  }
}
