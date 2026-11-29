// Runs after `vite build`: renders every route to static HTML in dist/ and writes rss.xml and sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
    const { routes, renderPage, renderRss, renderSitemap } = await vite.ssrLoadModule('/src/site.tsx');
    const template = fs.readFileSync('dist/index.html', 'utf8');

    for (const route of routes()) {
        const file = route === '/404' ? 'dist/404.html' : path.join('dist', route, 'index.html');
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, renderPage(route, template));
        console.log('rendered', file);
    }

    fs.writeFileSync('dist/rss.xml', renderRss('en'));
    fs.writeFileSync('dist/fr/rss.xml', renderRss('fr'));
    fs.writeFileSync('dist/sitemap.xml', renderSitemap());
} finally {
    await vite.close();
}
