// lib/routing/route-access.ts
const protectedRoutes = ["/admin", "/dashboard"];
const authRoutes = ["/login", "/signup"];

export const isProtectedRoute = (pathname: string) =>
  protectedRoutes.some((route) => pathname.startsWith(route));

export const isAuthRoute = (pathname: string) =>
  authRoutes.some((route) => pathname.startsWith(route));