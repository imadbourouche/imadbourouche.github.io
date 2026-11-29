import { defineConfig, type Plugin } from 'vite';
import fs from 'node:fs';

// In dev, render pages on each request so `npm run dev` shows the same HTML the build produces.
function devPages(): Plugin {
  return {
    name: 'dev-pages',
    configureServer(server) {
      return () =>
        server.middlewares.use(async (req, res, next) => {
          try {
            let url = (req.originalUrl ?? req.url ?? '/').split(/[?#]/)[0];
            if (!url.endsWith('/') && !url.includes('.')) url += '/';
            const { renderPage, renderRss, renderSitemap } = await server.ssrLoadModule('/src/site.tsx');
            const xml = { '/rss.xml': () => renderRss('en'), '/fr/rss.xml': () => renderRss('fr'), '/sitemap.xml': renderSitemap }[url];
            if (xml) {
              res.setHeader('Content-Type', 'application/xml');
              return res.end(xml());
            }
            const template = await server.transformIndexHtml(url, fs.readFileSync('index.html', 'utf8'));
            const html = renderPage(url, template);
            res.statusCode = html ? 200 : 404;
            res.setHeader('Content-Type', 'text/html');
            res.end(html ?? renderPage('/404', template));
          } catch (e) {
            next(e);
          }
        });
    },
  };
}

export default defineConfig({
  plugins: [devPages()],
  esbuild: { jsx: 'automatic' },
  build: {
    outDir: 'dist',
  },
  server: {
    port: 3000,
    open: true,
  },
});
