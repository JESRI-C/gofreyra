import { createStart, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";
import { publicPageResponse } from "./lib/public-presentation";
import { publicAssets } from "./lib/public-presentation-assets";

const publicPresentationMiddleware = createMiddleware().server(({ request, handlerType, next }) => {
  // RPC handlers retain their original middleware/authentication behavior.
  if (handlerType === "serverFn") return next();
  return publicPageResponse(request, publicAssets) ?? next();
});

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

export const startInstance = createStart(() => ({
  requestMiddleware: [publicPresentationMiddleware, errorMiddleware],
}));
