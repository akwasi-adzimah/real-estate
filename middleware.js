import nextAuthMiddleware from "next-auth/middleware";

// Next.js requires a named export `middleware`
export function middleware(request) {
  return nextAuthMiddleware(request);
}

export const config = {
  matcher: ["/properties/add", "/profile", "/properties/saved", "/messages"],
};
