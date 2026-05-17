import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import * as cheerio from "cheerio";

async function fetchImdbData() {
  const url = "https://www.imdb.com/name/nm17031825/";
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.4896.127 Safari/537.36",
        "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch IMDb");
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const projects: any[] = [];
    
    $('.ipc-metadata-list-summary-item').each((i, el) => {
      const title = $(el).find('a[class*="__t"]').text().trim() || $(el).find('.ipc-metadata-list-summary-item__t').text().trim();
      const year = $(el).find('span[class*="__yr"]').text().trim() || $(el).find('.ipc-metadata-list-summary-item__yr').text().trim() || $(el).find('.ipc-metadata-list-summary-item__cc').text().trim();
      const roles = $(el).find('ul[class*="__tc"]').text().trim() || $(el).find('.ipc-metadata-list-summary-item__tc').text().trim();
      
      if (title) {
        projects.push({ id: `scraped-${i}`, title, year, role: roles || "Atrezzo / Props" });
      }
    });

    if (projects.length === 0) {
      throw new Error("No projects parsed. IMDb might be blocking the request or the DOM changed.");
    }

    return projects;
  } catch (error) {
    // If scraping fails (e.g. 403 Forbidden from Cloud IP), use the updated fallback list
    // populated directly from the user's IMDb profile information.
    return [
      { id: "p1", title: "El inmortal", year: "2026", role: "Props", type: "Serie de TV", poster: "https://i.ibb.co/9923MFyz/Cartel-protfolio-qrro-7.png" },
      { id: "p2", title: "La noche cerrada", year: "2026", role: "Assistant Art Director", type: "Película", poster: "https://i.ibb.co/VYm1drXr/Cartel-protfolio-qrro.png" },
      { id: "p3", title: "Marfil", year: "2026", role: "Props", type: "Película", poster: "https://i.ibb.co/Wvg5yP8s/Cartel-protfolio-qrro-1.png" },
      { id: "p4", title: "Ébano", year: "2026", role: "Props", type: "Película", poster: "https://i.ibb.co/hRw7Kkq2/Cartel-protfolio-qrro-2.png" },
      { id: "p5", title: "El mal hijo", year: "2026", role: "Props", type: "Película", poster: "https://i.ibb.co/GQyhhVxn/Cartel-protfolio-qrro-3.png" },
      { id: "p6", title: "Desposados", year: "2026", role: "Assistant Art Director", type: "Película", poster: "https://i.ibb.co/rRcY0r0w/Cartel-protfolio-qrro-4.png" },
      { id: "p-el-olvido", title: "El Olvido", year: "2024", role: "Director de Arte", type: "Cortometraje", poster: "https://i.ibb.co/jZr9zDJH/Nuevo-CARTEL-EL-OVLIDO-rducido.jpg", trailer: "https://www.youtube.com/embed/zRNdGlnqZes" },
      { id: "p7", title: "La piel del tambor", year: "2022", role: "Props Assistant", type: "Película", poster: "https://i.ibb.co/fYrHBLfL/Cartel-protfolio-qrro-5.png" },
      { id: "p8", title: "A la cara", year: "2025", role: "Props", type: "Película", poster: "https://i.ibb.co/5hN892N3/Cartel-protfolio-qrro-6.png" },
      { id: "p9", title: "El Centro", year: "2025", role: "Props", type: "Serie de TV", poster: "https://i.ibb.co/Kz6d7Qf5/Cartel-protfolio-qrro-13.png" },
      { id: "p10", title: "Asuntos internos", year: "2024", role: "Props", type: "Miniserie de TV", poster: "https://i.ibb.co/9mDMVHWJ/Cartel-protfolio-qrro-8.png" },
      { id: "p11", title: "La chica de nieve", year: "2025", role: "Props: Art Department", type: "Serie de TV", poster: "https://i.ibb.co/tTm87FgR/Cartel-protfolio-qrro-9.png" },
      { id: "p12", title: "Machos Alfa", year: "2024", role: "Props: Art Department", type: "Serie de TV", poster: "https://i.ibb.co/rKYVY5Vn/Cartel-protfolio-qrro-10.png" },
      { id: "p13", title: "Vacaciones de verano", year: "2023", role: "Props", type: "Película", poster: "https://i.ibb.co/Xf6y69fr/Cartel-protfolio-qrro-11.png" },
      { id: "p14", title: "Express", year: "2023", role: "Props: Art Department", type: "Serie de TV", poster: "https://i.ibb.co/nM4gBrzJ/Cartel-protfolio-qrro-12.png" }
    ];
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/imdb", async (req, res) => {
    try {
      const data = [
      { id: "p1", title: "El inmortal", year: "2026", role: "Props", type: "Serie de TV", poster: "https://i.ibb.co/9923MFyz/Cartel-protfolio-qrro-7.png" },
      { id: "p2", title: "La noche cerrada", year: "2026", role: "Assistant Art Director", type: "Película", poster: "https://i.ibb.co/VYm1drXr/Cartel-protfolio-qrro.png" },
      { id: "p3", title: "Marfil", year: "2026", role: "Props", type: "Película", poster: "https://i.ibb.co/Wvg5yP8s/Cartel-protfolio-qrro-1.png" },
      { id: "p4", title: "Ébano", year: "2026", role: "Props", type: "Película", poster: "https://i.ibb.co/hRw7Kkq2/Cartel-protfolio-qrro-2.png" },
      { id: "p5", title: "El mal hijo", year: "2026", role: "Props", type: "Película", poster: "https://i.ibb.co/GQyhhVxn/Cartel-protfolio-qrro-3.png" },
      { id: "p6", title: "Desposados", year: "2026", role: "Assistant Art Director", type: "Película", poster: "https://i.ibb.co/rRcY0r0w/Cartel-protfolio-qrro-4.png" },
      { id: "p-el-olvido", title: "El Olvido", year: "2024", role: "Director de Arte", type: "Cortometraje", poster: "https://i.ibb.co/jZr9zDJH/Nuevo-CARTEL-EL-OVLIDO-rducido.jpg", trailer: "https://www.youtube.com/embed/zRNdGlnqZes" },
      { id: "p7", title: "La piel del tambor", year: "2022", role: "Props Assistant", type: "Película", poster: "https://i.ibb.co/fYrHBLfL/Cartel-protfolio-qrro-5.png" },
      { id: "p8", title: "A la cara", year: "2025", role: "Props", type: "Película", poster: "https://i.ibb.co/5hN892N3/Cartel-protfolio-qrro-6.png" },
      { id: "p9", title: "El Centro", year: "2025", role: "Props", type: "Serie de TV", poster: "https://i.ibb.co/Kz6d7Qf5/Cartel-protfolio-qrro-13.png" },
      { id: "p10", title: "Asuntos internos", year: "2024", role: "Props", type: "Miniserie de TV", poster: "https://i.ibb.co/9mDMVHWJ/Cartel-protfolio-qrro-8.png" },
      { id: "p11", title: "La chica de nieve", year: "2025", role: "Props: Art Department", type: "Serie de TV", poster: "https://i.ibb.co/tTm87FgR/Cartel-protfolio-qrro-9.png" },
      { id: "p12", title: "Machos Alfa", year: "2024", role: "Props: Art Department", type: "Serie de TV", poster: "https://i.ibb.co/rKYVY5Vn/Cartel-protfolio-qrro-10.png" },
      { id: "p13", title: "Vacaciones de verano", year: "2023", role: "Props", type: "Película", poster: "https://i.ibb.co/Xf6y69fr/Cartel-protfolio-qrro-11.png" },
      { id: "p14", title: "Express", year: "2023", role: "Props: Art Department", type: "Serie de TV", poster: "https://i.ibb.co/nM4gBrzJ/Cartel-protfolio-qrro-12.png" }
      ];
      // Note: No longer dynamically scraping to ensure custom posters and trailers always appear.
      res.json({ success: true, data });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
