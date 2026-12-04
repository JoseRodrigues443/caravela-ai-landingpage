import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

const ROUTE_META: Record<string, { title: string; description: string; lang: string }> = {
  demos: {
    title: "Caravela Demos — Private SaaS Showcase",
    description: "Private preview hub for Caravela Radar, Caravela Trust, and Caravela Pulse.",
    lang: "en",
  },
  radar: {
    title: "Caravela Radar — Inteligência de Concursos Públicos (Portal BASE & TED EU)",
    description:
      "Monitorização diária do Portal BASE, Diário da República e TED Europa com análise automática de Cadernos de Encargos em 30 segundos.",
    lang: "pt",
  },
  trust: {
    title: "Caravela Trust — EU AI Act & Security Trust Center in 15 Minutes",
    description:
      "Publish a customer-ready Trust Center, classify AI systems under the EU AI Act, and auto-fill enterprise security questionnaires — 100% EU-hosted.",
    lang: "en",
  },
  pulse: {
    title: "Caravela Pulse — Automated Weekly Client Reports for Software Agencies",
    description:
      "Turn GitHub PRs, Jira tickets, and Slack threads into branded Friday executive updates your clients actually read.",
    lang: "en",
  },
};

function githubPagesSpaRoutes(): Plugin {
  return {
    name: "github-pages-spa-routes",
    closeBundle() {
      const distDir = path.resolve(__dirname, "dist");
      const indexPath = path.join(distDir, "index.html");
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, "utf-8");
      fs.writeFileSync(path.join(distDir, "404.html"), baseHtml);

      for (const [slug, meta] of Object.entries(ROUTE_META)) {
        const routeDir = path.join(distDir, slug);
        fs.mkdirSync(routeDir, { recursive: true });
        const customHtml = baseHtml
          .replace('<html lang="en">', `<html lang="${meta.lang}">`)
          .replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`)
          .replace(
            /<meta name="description"[\s\S]*?\/>/,
            `<meta name="description" content="${meta.description}" />\n  <meta name="robots" content="noindex, nofollow" />`
          );
        fs.writeFileSync(path.join(routeDir, "index.html"), customHtml);
      }
    },
  };
}

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    githubPagesSpaRoutes(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
