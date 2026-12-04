// Rendered to static HTML at build time (see scripts/prerender.mjs). No JavaScript is sent to the browser.
// English pages live at /, French pages at /fr/.
import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import { posts, type Lang, type Post } from './posts';

export const SITE = 'https://imadbourouche.site';
const NAME = 'Imad Bourouche';
const GITHUB = 'https://github.com/imadbourouche';
const LINKEDIN = 'https://www.linkedin.com/in/imadbourouche/';
const EMAIL = 'imad.bourouche.pro@gmail.com';
const X = 'https://x.com/imadbourouche_';
const CV = 'https://drive.google.com/file/d/1DCwsibEeTw-TkpDOon1mms89tpOrYYu_/view?usp=sharing';
const KEYWORDS =
    'Imad Bourouche, Software Engineer, Backend Developer, Full Stack Developer, Montpellier, France, Java, Quarkus, Spring Boot, Ruby on Rails, Python, React, TypeScript, Distributed Systems, Databases';

// ---------------------------------------------------------------------------
// Text
// ---------------------------------------------------------------------------

const t = {
    en: {
        description:
            'Imad Bourouche is a software engineer based in France focused on backend and full-stack development, interested in payment systems, distributed systems, databases, performance optimization, and reliable software.',
        writing: 'Writing',
        experience: 'Experience',
        about: 'About',
        rss: 'RSS feed',
        recent: 'Recent writing',
        allPosts: 'All articles →',
        writingDescription: `Articles by ${NAME} about software engineering, backend systems, and things learned along the way.`,
        empty: "I'm working on writing my first articles.",
        back: '← Back to home',
        switchLabel: 'FR',
        switchTitle: 'Lire en français',
        experienceDescription: `Work experience of ${NAME}: software engineering at Tipsi, INRAE, and as a freelancer.`,
        aboutDescription: `About ${NAME}, a software engineer in Montpellier working on backend systems, distributed systems, and databases.`,
        intro: (
            <>
                <p>Hi, I'm Imad.</p>
                <p>
                    I'm a software engineer based in France, with a strong focus on backend and full-stack development.
                    I'm interested in payment systems, distributed systems, databases, performance optimization, and
                    building reliable software.
                </p>
                <p>I write about things I learn while working on and exploring software systems.</p>
            </>
        ),
        aboutText: (
            <>
                <p>
                    I'm a software engineer based in France, with a strong focus on backend and full-stack development.
                    I'm interested in payment systems, distributed systems, databases, performance optimization, and
                    building reliable software.
                </p>
                <p>
                    What I enjoy most is understanding how things work under the hood. I like rebuilding tools from scratch
                    to learn them, and I like owning my setup. This is where I write down what I learn along the way.
                </p>
                <p>
                    If you want to know more about my background and projects: <a href={CV}>CV</a>,{' '}
                    <a href={GITHUB}>GitHub</a>.
                </p>
                <p>
                    If you'd like to get in touch, feel free to email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                    <br />
                    You can also find me on <a href={LINKEDIN}>LinkedIn</a> or <a href={X}>X</a>.
                </p>
            </>
        ),
    },
    fr: {
        description:
            "Imad Bourouche est ingénieur logiciel en France, spécialisé en développement backend et full-stack, intéressé par les systèmes de paiement, les systèmes distribués, les bases de données, l'optimisation des performances et les logiciels fiables.",
        writing: 'Articles',
        experience: 'Expérience',
        about: 'À propos',
        rss: 'Flux RSS',
        recent: 'Articles récents',
        allPosts: 'Tous les articles →',
        writingDescription: `Articles de ${NAME} sur l'ingénierie logicielle, les systèmes backend et ce que j'apprends en chemin.`,
        empty: 'Je travaille sur mes premiers articles.',
        back: "← Retour à l'accueil",
        switchLabel: 'EN',
        switchTitle: 'Read in English',
        experienceDescription: `Parcours professionnel de ${NAME} : ingénierie logicielle chez Tipsi, à INRAE et en freelance.`,
        aboutDescription: `À propos de ${NAME}, ingénieur logiciel à Montpellier spécialisé en backend, systèmes distribués et bases de données.`,
        intro: (
            <>
                <p>Bonjour, je suis Imad.</p>
                <p>
                    Je suis ingénieur logiciel en France, spécialisé en développement backend et full-stack. Je
                    m'intéresse aux systèmes de paiement, aux systèmes distribués, aux bases de données, à
                    l'optimisation des performances et à la conception de logiciels fiables.
                </p>
                <p>J'écris sur ce que j'apprends en travaillant sur des systèmes logiciels et en les explorant.</p>
            </>
        ),
        aboutText: (
            <>
                <p>
                    Je suis ingénieur logiciel en France, spécialisé en développement backend et full-stack. Je
                    m'intéresse aux systèmes de paiement, aux systèmes distribués, aux bases de données, à
                    l'optimisation des performances et à la conception de logiciels fiables.
                </p>
                <p>
                    Ce que je préfère, c'est comprendre comment les choses fonctionnent sous le capot. J'aime reconstruire
                    des outils de zéro pour les comprendre, et j'aime maîtriser mes propres outils. C'est ici que je note
                    ce que j'apprends en chemin.
                </p>
                <p>
                    Pour en savoir plus sur mon parcours et mes projets : <a href={CV}>CV</a>,{' '}
                    <a href={GITHUB}>GitHub</a>.
                </p>
                <p>
                    Pour me contacter, n'hésitez pas à m'écrire à <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                    <br />
                    Vous pouvez aussi me trouver sur <a href={LINKEDIN}>LinkedIn</a> ou <a href={X}>X</a>.
                </p>
            </>
        ),
    },
} satisfies Record<Lang, unknown>;

type Localized = Record<Lang, string>;
const experience: { company: string; role: Localized; period: Localized; bullets: Record<Lang, string[]> }[] = [
    {
        company: 'Tipsi',
        role: { en: 'Software Engineer', fr: 'Ingénieur logiciel' },
        period: { en: 'Apr 2026 – present', fr: "avr. 2026 – aujourd'hui" },
        bullets: {
            en: [
                'Designed and built a distributed scheduler service that orchestrates asynchronous processing across microservices (Java, Quarkus, PostgreSQL, GCP), running 240K+ jobs',
                'Designed and deployed an RBAC system with JWT, across Next.js and Quarkus',
                'Deploy and operate microservices on Google Cloud with Terraform, with automated GitLab CI/CD deployments and production monitoring',
                'Built an event-driven architecture on Google Cloud Pub/Sub for asynchronous communication between microservices',
                'Designed a fraud detection architecture, audited REST API security, and hardened the microservices',
            ],
            fr: [
                "Conception et développement d'un scheduler distribué orchestrant les traitements asynchrones entre microservices (Java, Quarkus, PostgreSQL, GCP), 240K+ jobs",
                "Conception et déploiement d'un système RBAC avec JWT, sur Next.js et Quarkus",
                'Déploiement et exploitation de microservices sur Google Cloud avec Terraform, automatisation des déploiements via GitLab CI/CD et supervision de la production',
                "Mise en place d'une architecture événementielle sur Google Cloud Pub/Sub pour la communication asynchrone entre microservices",
                "Conception d'une architecture de détection de fraude, audit de sécurité des API REST et renforcement de la sécurité des microservices",
            ],
        },
    },
    {
        company: 'INRAE',
        role: { en: 'Software Engineer', fr: 'Ingénieur logiciel' },
        period: { en: 'Jan 2024 – Mar 2026', fr: 'janv. 2024 – mars 2026' },
        bullets: {
            en: [
                'Worked on AgroPortal, an open-source Ruby on Rails and Sinatra platform for scientific ontologies',
                'Refactored legacy code and added 200+ automated tests (Minitest, RSpec)',
                'Set up CI/CD pipelines (GitHub Actions, GitLab CI/CD), moving to releases twice a month',
                'Dockerized development environments, cutting onboarding time by 80%',
                'Integrated Sentry for error tracking, reducing MTTR by 25%',
                'Optimized backend performance: REST APIs, SPARQL queries, caching, pagination',
            ],
            fr: [
                "Développement d'AgroPortal, une plateforme open source Ruby on Rails et Sinatra pour les ontologies scientifiques",
                'Refactorisation du code legacy et ajout de 200+ tests automatisés (Minitest, RSpec)',
                'Mise en place de pipelines CI/CD (GitHub Actions, GitLab CI/CD), passage à deux releases par mois',
                "Dockerisation des environnements, réduisant de 80 % le temps d'onboarding",
                'Intégration de Sentry pour le suivi des erreurs, réduisant le MTTR de 25 %',
                'Optimisation des performances backend : API REST, requêtes SPARQL, cache, pagination',
            ],
        },
    },
    {
        company: 'Freelance',
        role: { en: 'Full Stack Developer', fr: 'Développeur full stack' },
        period: { en: 'Jan 2023 – present', fr: "janv. 2023 – aujourd'hui" },
        bullets: {
            en: [
                'Architected a LinkedIn automation platform (Luceed.ai) with microservices (Next.js, Nest.js)',
                'Built admin and user dashboards, notification services, and third-party API integrations',
            ],
            fr: [
                "Conception d'une plateforme d'automatisation LinkedIn (Luceed.ai) en microservices (Next.js, Nest.js)",
                "Développement de dashboards admin et utilisateur, de services de notifications et d'intégrations d'API tierces",
            ],
        },
    },
    {
        company: 'FINOUTSOURCE',
        role: { en: 'Full Stack Developer', fr: 'Développeur full stack' },
        period: { en: 'Jan 2023 – Dec 2023', fr: 'janv. 2023 – déc. 2023' },
        bullets: {
            en: [
                'Customized and deployed Odoo modules with Python, XML, and PostgreSQL',
                'Ran Odoo version migrations with zero data loss',
                'Deployed systems on on-premises servers with Docker',
                'Built a custom payment service integrated with the existing Odoo system',
            ],
            fr: [
                'Personnalisation et déploiement de modules Odoo avec Python, XML et PostgreSQL',
                'Migrations de versions Odoo sans perte de données',
                'Déploiement sur serveurs on-premises avec Docker',
                "Développement d'un service de paiement intégré au système Odoo existant",
            ],
        },
    },
    {
        company: 'RELEASIN',
        role: { en: 'Backend Developer Intern', fr: 'Stagiaire développeur backend' },
        period: { en: 'May 2022 – Jul 2022', fr: 'mai 2022 – juil. 2022' },
        bullets: {
            en: ['Built REST APIs with Node.js and MongoDB', 'Applied TDD, SOLID principles, and Clean Architecture'],
            fr: ["Développement d'API REST avec Node.js et MongoDB", 'Application du TDD, des principes SOLID et de la Clean Architecture'],
        },
    },
];

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------

const newTab = { target: '_blank', rel: 'noopener noreferrer' };
const prefix = (lang: Lang) => (lang === 'fr' ? '/fr' : '');
const postPath = (p: Post) => `${prefix(p.lang)}/writing/${p.slug}/`;
const translationOf = (p: Post) => posts.find((q) => q.slug === p.slug && q.lang !== p.lang);

const formatDate = (date: string, lang: Lang) =>
    new Date(date).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

function Layout({ lang, altPath, children }: { lang: Lang; altPath: string; children: ReactNode }) {
    const p = prefix(lang);
    const s = t[lang];
    return (
        <>
            <header className="site-header">
                <a href={`${p}/`} className="site-name">{NAME}</a>
                <nav>
                    <a href={`${p}/writing/`}>{s.writing}</a>
                    <a href={`${p}/experience/`}>{s.experience}</a>
                    <a href={`${p}/about/`}>{s.about}</a>
                    <a href={altPath} hrefLang={lang === 'en' ? 'fr' : 'en'} title={s.switchTitle} className="lang">{s.switchLabel}</a>
                    <button id="theme-toggle" type="button" className="theme-toggle" hidden aria-label="Toggle dark mode" />
                </nav>
            </header>
            <main>{children}</main>
        </>
    );
}

const HOME_POSTS = 5;

function PostList({ lang, limit }: { lang: Lang; limit?: number }) {
    const list = posts.filter((p) => p.lang === lang).slice(0, limit);
    if (!list.length) return <p>{t[lang].empty}</p>;
    return (
        <ul className="plain-list">
            {list.map((p) => (
                <li key={p.slug}>
                    <a href={p.link ?? postPath(p)} className="post-link">{p.title}</a>
                    <time className="post-date muted" dateTime={p.date}>{formatDate(p.date, lang)}</time>
                </li>
            ))}
        </ul>
    );
}

const RssLink = ({ lang }: { lang: Lang }) => (
    <p className="small"><a href={`${prefix(lang)}/rss.xml`} className="quiet">{t[lang].rss}</a></p>
);

function Home({ lang }: { lang: Lang }) {
    const s = t[lang];
    const hasMore = posts.filter((p) => p.lang === lang).length > HOME_POSTS;
    return (
        <>
            <section className="intro">
                {s.intro}
                <p className="profile-links">
                    <a href={LINKEDIN} {...newTab}>LinkedIn</a> · <a href={GITHUB} {...newTab}>GitHub</a> ·{' '}
                    <a href={CV} {...newTab}>CV</a>
                </p>
            </section>
            <section id="writing">
                <h2>{s.recent}</h2>
                <PostList lang={lang} limit={HOME_POSTS} />
                {hasMore && <p><a href={`${prefix(lang)}/writing/`}>{s.allPosts}</a></p>}
                <RssLink lang={lang} />
            </section>
        </>
    );
}

function WritingPage({ lang }: { lang: Lang }) {
    return (
        <>
            <h1>{t[lang].writing}</h1>
            <PostList lang={lang} />
            <RssLink lang={lang} />
        </>
    );
}

function ExperiencePage({ lang }: { lang: Lang }) {
    return (
        <>
            <h1>{t[lang].experience}</h1>
            {experience.map((e) => (
                <section key={e.company + e.period.en} className="job">
                    <p className="job-title">
                        <strong>{e.company}</strong> · {e.role[lang]} <span className="muted">· {e.period[lang]}</span>
                    </p>
                    <ul>
                        {e.bullets[lang].map((b) => <li key={b}>{b}</li>)}
                    </ul>
                </section>
            ))}
        </>
    );
}

function AboutPage({ lang }: { lang: Lang }) {
    return (
        <>
            <h1>{t[lang].about}</h1>
            {t[lang].aboutText}
        </>
    );
}

function PostBody({ post }: { post: Post }) {
    return (
        <Markdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeSlug, [rehypeHighlight, { detect: false }]]}
            components={{ img: ({ node, ...props }) => <img {...props} loading="lazy" /> }}
        >
            {post.body}
        </Markdown>
    );
}

function Article({ post }: { post: Post }) {
    return (
        <>
            <article>
                <header className="article-header">
                    <h1>{post.title}</h1>
                    <p className="muted"><time dateTime={post.date}>{formatDate(post.date, post.lang)}</time></p>
                    {post.description && <p className="description">{post.description}</p>}
                </header>
                <div className="prose"><PostBody post={post} /></div>
            </article>
            <p className="back"><a href={`${prefix(post.lang)}/`}>{t[post.lang].back}</a></p>
        </>
    );
}

// ---------------------------------------------------------------------------
// HTML head, routes, feeds
// ---------------------------------------------------------------------------

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const person = {
    '@type': 'Person',
    name: NAME,
    url: SITE + '/',
    jobTitle: 'Software Engineer',
    address: { '@type': 'PostalAddress', addressLocality: 'Montpellier', addressCountry: 'France' },
    sameAs: [GITHUB, LINKEDIN, X],
};

function head(o: { lang: Lang; title: string; description: string; path: string; altPath?: string; type: 'website' | 'article'; jsonLd?: object }) {
    const url = SITE + o.path;
    const tags = [
        `<title>${esc(o.title)}</title>`,
        `<meta name="description" content="${esc(o.description)}" />`,
        `<meta name="keywords" content="${esc(KEYWORDS)}" />`,
        `<link rel="canonical" href="${url}" />`,
        `<meta property="og:type" content="${o.type}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:title" content="${esc(o.title)}" />`,
        `<meta property="og:description" content="${esc(o.description)}" />`,
        `<meta property="og:site_name" content="${NAME}" />`,
        `<meta property="og:locale" content="${o.lang === 'fr' ? 'fr_FR' : 'en_US'}" />`,
        `<meta name="twitter:card" content="summary" />`,
        `<meta name="twitter:url" content="${url}" />`,
        `<meta name="twitter:title" content="${esc(o.title)}" />`,
        `<meta name="twitter:description" content="${esc(o.description)}" />`,
    ];
    tags.push(`<link rel="alternate" type="application/rss+xml" title="${NAME}${o.lang === 'fr' ? ' (FR)' : ''}" href="${prefix(o.lang)}/rss.xml" />`);
    if (o.altPath) {
        const other = o.lang === 'en' ? 'fr' : 'en';
        tags.push(`<link rel="alternate" hreflang="${o.lang}" href="${url}" />`);
        tags.push(`<link rel="alternate" hreflang="${other}" href="${SITE + o.altPath}" />`);
        tags.push(`<link rel="alternate" hreflang="x-default" href="${SITE + (o.lang === 'en' ? o.path : o.altPath)}" />`);
    }
    if (o.jsonLd) tags.push(`<script type="application/ld+json">${JSON.stringify(o.jsonLd).replace(/</g, '\\u003c')}</script>`);
    return tags.join('\n    ');
}

/** All URLs to prerender. Each one becomes <path>/index.html; '/404' becomes 404.html. */
export const routes = () => [
    ...['/', '/writing/', '/experience/', '/about/'].flatMap((r) => [r, '/fr' + r]),
    ...posts.filter((p) => !p.link).map(postPath),
    '/404',
];

/** Returns the full HTML for a URL, or null if the URL doesn't exist. */
export function renderPage(path: string, template: string): string | null {
    const lang: Lang = path.startsWith('/fr/') ? 'fr' : 'en';
    const rest = lang === 'fr' ? path.slice(3) : path; // path without the /fr prefix
    const otherPrefix = prefix(lang === 'en' ? 'fr' : 'en');
    const s = t[lang];
    let page: { head: string; body: ReactNode; altPath: string };

    const post = posts.find((p) => postPath(p) === path);
    if (rest === '/' || rest === '/writing/' || rest === '/experience/' || rest === '/about/') {
        const altPath = otherPrefix + rest;
        const meta = {
            '/': {
                title: `${NAME} — ${lang === 'fr' ? 'Ingénieur logiciel' : 'Software Engineer'}`,
                description: s.description,
                body: <Home lang={lang} />,
                jsonLd: { '@context': 'https://schema.org', ...person },
            },
            '/writing/': { title: `${s.writing} — ${NAME}`, description: s.writingDescription, body: <WritingPage lang={lang} />, jsonLd: undefined },
            '/experience/': { title: `${s.experience} — ${NAME}`, description: s.experienceDescription, body: <ExperiencePage lang={lang} />, jsonLd: undefined },
            '/about/': {
                title: `${s.about} — ${NAME}`,
                description: s.aboutDescription,
                body: <AboutPage lang={lang} />,
                jsonLd: { '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: person },
            },
        }[rest];
        page = { head: head({ lang, path, altPath, type: 'website', ...meta }), body: meta.body, altPath };
    } else if (post) {
        const tr = translationOf(post);
        page = {
            head:
                head({
                    lang,
                    title: `${post.title} — ${NAME}`,
                    description: post.description ?? s.description,
                    path,
                    altPath: tr && postPath(tr),
                    type: 'article',
                    jsonLd: { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.description, datePublished: post.date, inLanguage: lang, author: person, url: SITE + path },
                }) + `\n    <meta property="article:published_time" content="${post.date}" />`,
            body: <Article post={post} />,
            altPath: tr ? postPath(tr) : otherPrefix + '/',
        };
    } else if (path === '/404') {
        page = {
            head: `<title>Page not found — ${NAME}</title>\n    <meta name="robots" content="noindex" />`,
            body: <><h1>Page not found</h1><p><a href="/">← Back to home</a></p></>,
            altPath: '/fr/',
        };
    } else {
        return null;
    }
    const body = renderToStaticMarkup(<Layout lang={lang} altPath={page.altPath}>{page.body}</Layout>);
    return template
        .replace('<html lang="en"', `<html lang="${lang}"`)
        .replace('<!--head-->', () => page.head)
        .replace('<!--app-->', () => body);
}

/** sitemap.xml: articles use their publication date, other pages the build date. */
export function renderSitemap(): string {
    const today = new Date().toISOString().slice(0, 10);
    const urls = routes()
        .filter((r) => r !== '/404')
        .map((r) => {
            const post = posts.find((p) => postPath(p) === r);
            const priority = r === '/' || r === '/fr/' ? '1.0' : post ? '0.8' : '0.6';
            return `  <url>\n    <loc>${SITE}${r}</loc>\n    <lastmod>${post ? post.date : today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
        });
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

/** RSS 2.0 feed of the articles in one language, with full content. */
export function renderRss(lang: Lang): string {
    const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;
    const items = posts
        .filter((p) => p.lang === lang)
        .map((p) => {
            const url = p.link ?? SITE + postPath(p);
            const html = renderToStaticMarkup(<PostBody post={p} />).replace(/(src|href)="\//g, `$1="${SITE}/`);
            return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${cdata(html)}</description>
    </item>`;
        });
    return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${NAME}</title>
    <link>${SITE}${prefix(lang)}/</link>
    <description>${esc(t[lang].description)}</description>
    <language>${lang}</language>
    <atom:link href="${SITE}${prefix(lang)}/rss.xml" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`;
}
