import { NextResponse } from "next/server";
import crypto from "node:crypto";

const MODULUS_LENGTH = 2048;
const PUBLIC_KEY_ENCODING = { type: "spki" as const, format: "pem" as const };
const PRIVATE_KEY_ENCODING = {
  type: "pkcs8" as const,
  format: "pem" as const,
};

/**
 * POST /api/crypto/asymmetric/keys
 * Gera um par de chaves RSA (pública e privada) para uso no laboratório.
 * Retorna as chaves em formato PEM (SPKI para pública, PKCS#8 para privada).
 */
export async function POST() {
  try {
    const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
      modulusLength: MODULUS_LENGTH,
      publicKeyEncoding: PUBLIC_KEY_ENCODING,
      privateKeyEncoding: PRIVATE_KEY_ENCODING,
    });

    return NextResponse.json({
      publicKey,
      privateKey,
    });
  } catch (e) {
    console.error("[api/crypto/asymmetric/keys]", e);
    return NextResponse.json(
      { error: "Erro ao gerar par de chaves." },
      { status: 500 }
    );
  }
}
