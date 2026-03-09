import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 12;
const AUTH_TAG_LENGTH = 16;

/**
 * Deriva chave de 32 bytes a partir da string (mesma lógica do encrypt).
 */
function deriveKey(secret: string): Buffer {
  return crypto.createHash("sha256").update(secret, "utf8").digest();
}

/**
 * POST /api/crypto/symmetric/decrypt
 * Body: { ciphertext: string, key: string }
 * Retorna: { message: string } ou 400 com mensagem de erro (ex.: chave incorreta)
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const ciphertextB64 = typeof body?.ciphertext === "string" ? body.ciphertext.trim() : "";
    const keyString = typeof body?.key === "string" ? body.key : "";

    if (!ciphertextB64) {
      return NextResponse.json(
        { error: "O texto cifrado é obrigatório." },
        { status: 400 }
      );
    }

    if (!keyString.trim()) {
      return NextResponse.json(
        { error: "A chave secreta é obrigatória." },
        { status: 400 }
      );
    }

    let buffer: Buffer;
    try {
      buffer = Buffer.from(ciphertextB64, "base64");
    } catch {
      return NextResponse.json(
        { error: "Texto cifrado inválido (não é base64)." },
        { status: 400 }
      );
    }

    if (buffer.length < IV_LENGTH + AUTH_TAG_LENGTH) {
      return NextResponse.json(
        { error: "Texto cifrado inválido (tamanho insuficiente)." },
        { status: 400 }
      );
    }

    const iv = buffer.subarray(0, IV_LENGTH);
    const authTag = buffer.subarray(IV_LENGTH, IV_LENGTH + AUTH_TAG_LENGTH);
    const encrypted = buffer.subarray(IV_LENGTH + AUTH_TAG_LENGTH);
    const key = deriveKey(keyString);

    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv, {
      authTagLength: AUTH_TAG_LENGTH,
    });
    decipher.setAuthTag(authTag);

    const message = Buffer.concat([
      decipher.update(encrypted),
      decipher.final(),
    ]).toString("utf8");

    return NextResponse.json({ message });
  } catch (e) {
    // Chave errada ou dados adulterados: getAuthTag/final falham
    const msg = e instanceof Error ? e.message : "Erro ao descriptografar.";
    const isKeyOrTag = /wrong|auth|tag|invalid|decipher/i.test(msg);
    return NextResponse.json(
      {
        error: isKeyOrTag
          ? "Chave incorreta ou texto cifrado inválido. Use a mesma chave usada na criptografia."
          : "Erro ao descriptografar.",
      },
      { status: 400 }
    );
  }
}
