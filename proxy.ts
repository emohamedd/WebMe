import { NextResponse, type NextRequest } from "next/server";

/** "/" goes to the visitor's language: the one they chose, else their browser's, else French. */
export function proxy(req: NextRequest) {
  const saved = req.cookies.get("lang")?.value;
  const first = (req.headers.get("accept-language") ?? "").split(",").map((x) => x.trim().slice(0, 2).toLowerCase()).find((x) => x === "fr" || x === "en");
  const url = req.nextUrl.clone();
  url.pathname = saved === "en" || saved === "fr" ? `/${saved}` : `/${first ?? "fr"}`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}
export const config = { matcher: "/" };
