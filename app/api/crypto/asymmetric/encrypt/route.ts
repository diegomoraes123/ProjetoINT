import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

/**
 * RSA 2048 com OAEP SHA-256: tamanho máximo do buffer ≈ 256 - 2*32 - 2 = 190 bytes.
 * Limite conservador para UTF-8 (até ~180 caracteres dependendo dos bytes).
 */
const MAX_MESSAGE_BYTES = 190;

/**
 * POST /api/crypto/asymmetric/encrypt
 * Body: { message: string, publicKey: string } (publicKey em PEM)
 * Criptografa a mensagem com a chave pública RSA (OAEP, SHA-256).
 * Retorna: { ciphertext: string } em base64.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message = typeof body?.message === "string" ? body.message : "";
    const publicKeyPem = typeof body?.publicKey === "string" ? body.publicKey.trim() : "";

    if (!publicKeyPem) {
      return NextResponse.json(
        { error: "A chave pública é obrigatória. Gere um par de chaves primeiro." },
        { status: 400 }
      );
    }

    const messageBuffer = Buffer.from(message, "utf8");
    if (messageBuffer.length > MAX_MESSAGE_BYTES) {
      return NextResponse.json(
        {
          error: `Mensagem muito longa. Com RSA 2048 (OAEP) o limite é ~${MAX_MESSAGE_BYTES} bytes (~180 caracteres). Use um texto mais curto.`,
        },
        { status: 400 }
      );
    }

    const encrypted = crypto.publicEncrypt(
      {
        key: publicKeyPem,
        padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: "sha256",
      },
      messageBuffer
    );

    return NextResponse.json({
      ciphertext: encrypted.toString("base64"),
    });
  } catch (e) {
    console.error("[api/crypto/asymmetric/encrypt]", e);
    const msg = e instanceof Error ? e.message : "";
    if (/invalid|key|padding/i.test(msg)) {
      return NextResponse.json(
        { error: "Chave pública inválida ou formato incorreto." },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Erro ao criptografar." },
      { status: 500 }
    );
  }
}
