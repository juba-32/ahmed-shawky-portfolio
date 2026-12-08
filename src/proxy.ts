import { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleI18n = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  // English is the default for first-time visitors whatever the browser language.
  // A saved choice (NEXT_LOCALE cookie) is still honoured.
  const headers = new Headers(request.headers);
  headers.delete("accept-language");
  return handleI18n(new NextRequest(request.url, { headers }));
}

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
