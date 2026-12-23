import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const cookie = request.headers.get("cookie");
  if (!cookie) return;

  try {
    const res = await fetch("http://localhost:8080/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", cookie },
      body: JSON.stringify({ query: "{ me { id } }" }),
      signal: AbortSignal.timeout(2000),
    });
    const { data } = await res.json();
    if (data?.me) return NextResponse.redirect(new URL("/", request.url));
  } catch {}
}

export const config = {
  matcher: ["/login", "/register"],
};
