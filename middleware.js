import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware({
  publicRoutes: ["/", "product-details/(.*)"], 
});

export const config = {
  matcher: [
    // تجاهل ملفات النظام
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|png|svg|ico|woff2?|ttf|webp|gif|json)).*)',
    // API
    '/(api|trpc)(.*)',
  ],
};
