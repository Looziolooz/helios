import { notFound } from "next/navigation";

/**
 * Qualsiasi percorso non gestito sotto /[lang] finisce qui e mostra la 404
 * del segmento — con nav, footer e lingua giusta — invece della pagina di
 * default di Next. `global-not-found` farebbe lo stesso ma è sperimentale.
 */
export default function CatchAll(): never {
  notFound();
}
