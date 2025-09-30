import { auth } from "@/lib/next-auth";

export default auth((req: any) => {
  // Add any custom middleware logic here if needed
});

export const config = {
  matcher: ["/profile", "/admin/:path*"],
};
