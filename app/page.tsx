import { redirect } from "next/navigation";

/**
 * Página inicial: redireciona para o Laboratório de Hashes como primeira ferramenta.
 */
export default function Home() {
  redirect("/hashes");
}
