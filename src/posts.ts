/// <reference types="vite/client" />
import frontMatter from 'front-matter';

export type Lang = 'en' | 'fr';

export interface Post {
    slug: string;
    lang: Lang;
    title: string;
    date: string; // YYYY-MM-DD
    description?: string;
    /** External URL: the post is listed but links out instead of having its own page. */
    link?: string;
    body: string;
}

// Every file in src/content/writing/ is a published article.
//   my-article.md     -> English, /writing/my-article/
//   my-article.fr.md  -> French,  /fr/writing/my-article/  (optional translation)
// Front matter `link: https://…` lists the post but sends readers to that URL.
const files = import.meta.glob('./content/writing/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const posts: Post[] = Object.entries(files)
    .map(([file, raw]) => {
        const { attributes: a, body } = frontMatter<{ title?: string; date?: string | Date; description?: string; link?: string }>(raw);
        if (!a.title || !a.date) throw new Error(`${file}: front matter needs a title and a date`);
        const date = a.date instanceof Date ? a.date.toISOString().slice(0, 10) : String(a.date);
        const name = file.split('/').pop()!.replace(/\.md$/, '');
        const lang: Lang = name.endsWith('.fr') ? 'fr' : 'en';
        return { slug: name.replace(/\.fr$/, ''), lang, title: a.title, date, description: a.description, link: a.link, body };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
