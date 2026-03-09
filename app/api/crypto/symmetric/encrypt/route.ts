import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 12;
const AUTH_TAG_LENGTH = 16;
const KEY_LENGTH = 32;

/**
 * Deriva uma chave de 32 bytes (256 bits) a partir da string digitada pelo usuário.
 * Usa SHA-256 para manter tamanho fixo e determinístico (mesma chave → mesmo resultado).
 */
function deriveKey(secret: string): Buffer {
  return crypto.createHash("sha256").update(secret, "utf8").digest();
}

/**
 * POST /api/crypto/symmetric/encrypt
 * Body: { message: string, key: string }
 * Retorna: { ciphertext: string } (base64: IV + authTag + ciphertext)
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message = typeof body?.message === "string" ? body.message : "";
    const keyString = typeof body?.key === "string" ? body.key : "";

    if (!keyString.trim()) {
      return NextResponse.json(
        { error: "A chave secreta é obrigatória." },
        { status: 400 }
      );
    }

    const key = deriveKey(keyString);
    const iv = crypto.randomBytes(IV_LENGTH);

    const cipher = crypto.createCipheriv(ALGORITHM, key, iv, {
      authTagLength: AUTH_TAG_LENGTH,
    });

    const encrypted = Buffer.concat([
      cipher.update(message, "utf8"),
      cipher.final(),
    ]);
    const authTag = cipher.getAuthTag();

    // Formato: IV (12) + AuthTag (16) + Ciphertext — em base64 para transporte
    const result = Buffer.concat([iv, authTag, encrypted]).toString("base64");

    return NextResponse.json({ ciphertext: result });
  } catch (e) {
    console.error("[api/crypto/symmetric/encrypt]", e);
    return NextResponse.json(
      { error: "Erro ao criptografar." },
      { status: 500 }
    );
  }
}
