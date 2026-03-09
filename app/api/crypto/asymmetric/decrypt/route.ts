import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

/**
 * POST /api/crypto/asymmetric/decrypt
 * Body: { ciphertext: string, privateKey: string } (privateKey em PEM)
 * Descriptografa com a chave privada RSA (OAEP, SHA-256).
 * Retorna: { message: string }
 * Se a chave não corresponder ao cifrado ou dados adulterados, retorna 400.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const ciphertextB64 = typeof body?.ciphertext === "string" ? body.ciphertext.trim() : "";
    const privateKeyPem = typeof body?.privateKey === "string" ? body.privateKey.trim() : "";

    if (!ciphertextB64) {
      return NextResponse.json(
        { error: "O texto cifrado é obrigatório." },
        { status: 400 }
      );
    }

    if (!privateKeyPem) {
      return NextResponse.json(
        { error: "A chave privada é obrigatória." },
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

    const decrypted = crypto.privateDecrypt(
      {
        key: privateKeyPem,
        padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: "sha256",
      },
      buffer
    );

    const message = decrypted.toString("utf8");
    return NextResponse.json({ message });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    // Chave errada ou cifrado não correspondente
    if (/decryption failed|wrong|invalid|key|padding|oaep/i.test(msg)) {
      return NextResponse.json(
        {
          error:
            "Falha na descriptografia. Use a chave privada do par que gerou a chave pública usada na criptografia.",
        },
        { status: 400 }
      );
    }
    console.error("[api/crypto/asymmetric/decrypt]", e);
    return NextResponse.json(
      { error: "Erro ao descriptografar." },
      { status: 500 }
    );
  }
}
