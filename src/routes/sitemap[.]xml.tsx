import { createFileRoute } from "@tanstack/react-router";
import { EMPTY_SITEMAP } from "@/lib/public-presentation";

const response = (head = false) => new Response(head ? null : EMPTY_SITEMAP, {
  headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-store" },
});

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => response(),
      HEAD: () => response(true),
    },
  },
});
