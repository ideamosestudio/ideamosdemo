import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: [
          "Googlebot", "Bingbot", "Applebot", "OAI-SearchBot", "ChatGPT-User",
          "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User",
        ],
        allow: "/",
      },
      {
        // Google-Extended también controla el uso para fundamentar respuestas de Gemini.
        // Googlebot conserva el acceso a la búsqueda de Google.
        userAgent: [
          "GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended",
          "CCBot", "Bytespider", "meta-externalagent",
        ],
        disallow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
