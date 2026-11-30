import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      OPTIONS: async ({ request }) => {
        const { handlePagesContact } = await import("@/lib/contact-http.server");
        return handlePagesContact(request);
      },
      POST: async ({ request }) => {
        const { handlePagesContact } = await import("@/lib/contact-http.server");
        return handlePagesContact(request);
      },
    },
  },
});
