import { createFileRoute } from "@tanstack/react-router";
import { CRAWLER_RULES } from "@/lib/public-presentation";

const response = (head = false) => new Response(head ? null : CRAWLER_RULES, {
  headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
});

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () => response(),
      HEAD: () => response(true),
    },
  },
});
