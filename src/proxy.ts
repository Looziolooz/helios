import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALES } from "@/i18n";

/**
 * Routing per lingua (Next 16: "proxy", l'ex middleware).
 *
 * Ogni pagina vive sotto /it o /en. Una richiesta senza prefisso viene
 * rediretta alla lingua migliore: prima la preferenza salvata dallo
 * switcher (cookie), poi l'Accept-Language del browser, poi l'italiano.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = LOCALES.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  const cookie = request.cookies.get("helios-lang")?.value;
  const header = request.headers.get("accept-language") ?? "";

  const locale =
    cookie && (LOCALES as readonly string[]).includes(cookie)
      ? cookie
      : header.toLowerCase().startsWith("en")
        ? "en"
        : DEFAULT_LOCALE;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Salta asset e interni: solo le route di pagina vanno localizzate.
  matcher: ["/((?!_next|api|team|hero|favicon\\.ico|.*\\..*).*)"],
};
