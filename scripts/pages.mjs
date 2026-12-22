// Renders every page except the homepage, plus the feed, sitemap and llms files,
// from content/. Output is plain HTML: no client rendering, no framework.
import { createHash } from 'node:crypto';
import { posts as articles } from '../content/posts.mjs';
import { projects, ventures } from '../content/projects.mjs';

export const origin = 'https://zent7x.com';
const posts = [...articles].sort((a, b) => b.date.localeCompare(a.date));
const person = `${origin}/#person`;
const email = 'zentex@warm.run';
// Change these only when the page's content changes.
const homeModified = '2026-12-23';
const projectsModified = '2026-12-16';

export const bio = 'Adeeb Bashir, known online as zentex (handle zent7x), is a founder and security researcher in Kashmir, India. Adeeb is building warm.run and routing.run and makes open-source developer tools.';

const esc = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const isHeading = (block) => block.startsWith('## ');
const image = (block) => block.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
const longDate = (iso) => new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));

function inline(text, absolute = false) {
  return text.split(/(`[^`]+`|\[[^\]]+\]\([^)\s]+\))/).map((part) => {
    if (/^`[^`]+`$/.test(part)) return `<code>${esc(part.slice(1, -1))}</code>`;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!link) return esc(part);
    const href = absolute ? new URL(link[2], origin).href : link[2];
    const external = /^https?:/.test(link[2]) ? ' target="_blank" rel="noopener"' : '';
    return `<a href="${esc(href)}"${absolute ? '' : external}>${esc(link[1])}</a>`;
  }).join('');
}

function article(body, absolute = false) {
  return body.map((block) => {
    if (isHeading(block)) return `<h2>${inline(block.slice(3), absolute)}</h2>`;
    const img = image(block);
    if (img) return `<p><img src="${absolute ? origin : ''}${img[2]}" alt="${esc(img[1])}"${absolute ? '' : ' loading="lazy"'} /></p>`;
    return `<p>${inline(block, absolute)}</p>`;
  }).join('\n');
}

const plain = (block) => block.replace(/^## /, '').replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1').replace(/`/g, '');
const wordCount = (body) => body.map(plain).join(' ').split(/\s+/).filter(Boolean).length;

const themeScript = `try{if(localStorage.getItem('zentex-theme')==='light')document.documentElement.classList.add('site-white')}catch(_){}`;
const themeHash = createHash('sha256').update(themeScript).digest('base64');
const csp = `default-src 'self'; script-src 'self' 'sha256-${themeHash}'; style-src 'self'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'`;

const personNode = {
  '@type': 'Person', '@id': person, name: 'Adeeb Bashir', alternateName: ['zentex', 'zent7x'], url: `${origin}/`,
  jobTitle: 'Founder and security researcher',
  sameAs: ['https://github.com/zent7x', 'https://x.com/zent7x', 'https://www.linkedin.com/in/adeeb-ahmad-555131340/'],
};
const breadcrumbs = (...items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], index) => ({
    '@type': 'ListItem', position: index + 1, name, item: `${origin}${path}`,
  })),
});

function layout({ path, title, description, main, active = '', schema, type = 'website', og = '/media/og-portfolio.png', ogAlt = 'Adeeb Bashir, founder and security researcher in Kashmir', index = true, head = '' }) {
  const url = `${origin}${path}`;
  const nav = [['About', '/#about'], ['Work', '/#work'], ['Writing', '/blog'], ['Elsewhere', '/#more']];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="Content-Security-Policy" content="${csp}" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="author" content="Adeeb Bashir" />
  <meta name="robots" content="${index ? 'index,follow,max-image-preview:large' : 'noindex,follow'}" />
  <meta name="referrer" content="strict-origin-when-cross-origin" />
  <meta name="theme-color" content="#141414" id="theme-color" />
${path ? `  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="${type}" />
  <meta property="og:site_name" content="zentex" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${origin}${og}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${esc(ogAlt)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@zent7x" />
  <meta name="twitter:creator" content="@zent7x" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${origin}${og}" />
` : ''}${head}  <link rel="alternate" type="application/rss+xml" title="zentex · Writing" href="${origin}/feed.xml" />
  <link rel="preload" href="/assets/geist-sans-latin-400-normal-gapTbOY8.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
  <link rel="icon" href="/favicon-256.png" type="image/png" sizes="256x256" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
${schema ? `  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }).replace(/</g, '\\u003c')}</script>\n` : ''}  <script>${themeScript}</script>
  <link rel="stylesheet" href="/portfolio.css" />
  <link rel="stylesheet" href="/pages.css" />
  <script src="/page.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="page">
    <header class="top">
      <a class="identity" href="/" aria-label="Adeeb Bashir, home">
        <img class="avatar" src="/avatar.png" alt="" width="42" height="42" />
        <span class="identity__text"><strong>Adeeb Bashir</strong><span class="identity__alias">zentex</span></span>
      </a>
      <div class="header-actions">
        <button class="icon-button theme-toggle" id="theme-toggle" type="button" hidden>
          <svg class="sun" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>
          <svg class="moon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/></svg>
        </button>
      </div>
    </header>
    <nav class="page-nav" aria-label="Main navigation">
${nav.map(([label, href]) => `      <a href="${href}"${label === active ? ' aria-current="page"' : ''}>${label}</a>`).join('\n')}
    </nav>
    <main id="main" tabindex="-1">
${main}
    </main>
    <footer class="foot">
      <div class="location"><span>Kashmir, India</span></div>
      <span class="colophon"><a href="/projects">Projects</a><span class="footer-dot">·</span><a href="/feed.xml">RSS</a><span class="footer-dot">·</span><a href="/privacy">Privacy</a><span class="footer-dot">·</span><a href="/terms">Terms</a></span>
    </footer>
  </div>
</body>
</html>
`;
}

function postPage(post) {
  const path = `/blog/${post.slug}`;
  const url = `${origin}${path}`;
  const index = posts.indexOf(post);
  const neighbours = [['Newer', posts[index - 1]], ['Older', posts[index + 1]]].filter(([, other]) => other);
  return layout({
    path, title: `${post.title} · Adeeb Bashir`, description: post.summary, active: 'Writing',
    type: 'article', og: post.og, ogAlt: `${post.title}, by Adeeb Bashir`,
    head: `  <meta property="article:published_time" content="${post.date}" />
  <meta property="article:modified_time" content="${post.modified}" />
  <meta property="article:author" content="${origin}/" />
`,
    schema: [
      {
        '@type': 'BlogPosting', '@id': `${url}#post`, headline: post.title, description: post.summary, url,
        datePublished: post.date, dateModified: post.modified,
        author: personNode, publisher: { '@id': person },
        image: `${origin}${post.og}`, mainEntityOfPage: url,
        isPartOf: { '@type': 'Blog', '@id': `${origin}/blog#blog`, name: 'zentex · Writing', url: `${origin}/blog` },
        inLanguage: 'en', wordCount: wordCount(post.body),
      },
      breadcrumbs(['zentex', '/'], ['Writing', '/blog'], [post.title, path]),
    ],
    main: `      <article class="post">
        <header class="post-head">
          <h1>${esc(post.title)}</h1>
          <p class="post-meta"><span>By <a href="/" rel="author">Adeeb Bashir</a></span><time datetime="${post.date}">${longDate(post.date)}</time><span>${post.minutes} min read</span></p>
        </header>
        <div class="prose">
${article(post.body)}
        </div>
      </article>
      <aside class="post-related" aria-label="Related">
        <h2>Related</h2>
        <ul>${post.also.map(({ href, label }) => `<li><a href="${href}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${esc(label)}</a></li>`).join('')}</ul>
      </aside>
      <nav class="post-nav" aria-label="More writing">
${neighbours.map(([label, other]) => `        <a class="post-nav__${label.toLowerCase()}" href="/blog/${other.slug}"><span>${label}</span><strong>${esc(other.title)}</strong></a>`).join('\n')}
      </nav>
      <p class="post-reply">Reply by email: <a href="mailto:${email}?subject=${encodeURIComponent(post.title)}">${email}</a></p>`,
  });
}

function blogPage() {
  const description = 'Writing by Adeeb Bashir (zentex) on LLM routing, coding agents, terminals, security work, and life around them.';
  return layout({
    path: '/blog', title: 'Writing · Adeeb Bashir (zentex)', description, active: 'Writing',
    schema: [
      {
        '@type': 'Blog', '@id': `${origin}/blog#blog`, name: 'zentex · Writing', url: `${origin}/blog`, description,
        inLanguage: 'en', author: personNode,
        blogPost: posts.map((post) => ({
          '@type': 'BlogPosting', '@id': `${origin}/blog/${post.slug}#post`, headline: post.title,
          url: `${origin}/blog/${post.slug}`, datePublished: post.date, author: { '@id': person },
        })),
      },
      breadcrumbs(['zentex', '/'], ['Writing', '/blog']),
    ],
    main: `      <h1 class="panel-title">Writing</h1>
      <p class="panel-intro">Notes on things I’m building and learning.</p>
      <ul class="writing-list block">
${posts.map((post) => `        <li><a href="/blog/${post.slug}"><div><h2>${esc(post.title)}</h2><p>${esc(post.summary)}</p></div><time datetime="${post.date}">${longDate(post.date)}</time></a></li>`).join('\n')}
      </ul>
      <p class="page-more"><a href="/feed.xml">Subscribe via RSS</a></p>`,
  });
}

const repo = (project) => `https://github.com/zent7x/${project.id}`;

function projectsPage() {
  return layout({
    path: '/projects', title: 'Open-source projects by Adeeb Bashir (zentex)', active: 'Work',
    description: 'terminal-fenster, grasp, cogrep, codemap, mcp-guard and tally: what each open-source tool does, how to install it, and where its limits are.',
    schema: [
      {
        '@type': 'CollectionPage', '@id': `${origin}/projects#page`, url: `${origin}/projects`,
        name: 'Open-source projects by Adeeb Bashir (zentex)', inLanguage: 'en', dateModified: projectsModified, author: personNode,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: projects.map((project, index) => ({
            '@type': 'ListItem', position: index + 1,
            item: {
              '@type': 'SoftwareSourceCode', '@id': `${origin}/projects#${project.id}`, name: project.name,
              description: project.summary, url: `${origin}/projects#${project.id}`, codeRepository: repo(project),
              programmingLanguage: project.language, license: 'https://opensource.org/license/mit', author: { '@id': person },
            },
          })),
        },
      },
      breadcrumbs(['zentex', '/'], ['Projects', '/projects']),
    ],
    main: `      <h1 class="panel-title">Open-source projects</h1>
      <p class="panel-intro">Small tools I’ve built and shared. All of them are MIT licensed and run on your own machine.</p>
      <div class="project-list">
${projects.map((project) => `        <section class="project-entry" id="${project.id}" aria-labelledby="${project.id}-title">
          <div class="project-entry__head">
            <span class="mark-v2 brand-${project.brand}"><svg class="project-mark" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><use href="/logos/v2/marks.svg#${project.id}"></use></svg></span>
            <h2 id="${project.id}-title">${project.name}</h2><span class="project-entry__lang">${project.language}</span>
          </div>
          <p class="project-entry__lead">${esc(project.summary)}</p>
${project.body.map((text) => `          <p>${esc(text)}</p>`).join('\n')}
${project.install ? `          <pre tabindex="0" aria-label="${esc(project.installNote)}"><code>${esc(project.install)}</code></pre>\n          <p class="project-entry__note">${esc(project.installNote)}</p>\n` : ''}          <p class="project-entry__links"><a href="${repo(project)}" target="_blank" rel="noopener">Source</a>${project.links.map(([label, href]) => `<a href="${href}">${esc(label)}</a>`).join('')}</p>
        </section>`).join('\n')}
      </div>`,
  });
}

const mail = `<a href="mailto:${email}">${email}</a>`;
const simple = (path, title, description, heading, paragraphs) => layout({
  path, title, description, index: false,
  main: `      <h1 class="panel-title">${heading}</h1>
      <div class="prose">
${paragraphs.map((text) => `        <p>${text}</p>`).join('\n')}
      </div>`,
});

export function renderPages() {
  const pages = {
    blog: blogPage(),
    projects: projectsPage(),
    privacy: simple('/privacy', 'Privacy · zentex', 'How zent7x.com treats your data: no accounts, no analytics, no tracking cookies.', 'How this site treats your data', [
      'This is a personal site for Adeeb Bashir. It is not a product with user accounts.',
      'Email links open your own mail app. Nothing you write is stored on a server owned by this site.',
      'There is no analytics pixel, no ad network, and no cookie banner because there are no tracking cookies.',
      `Questions: ${mail}`,
    ]),
    terms: simple('/terms', 'Terms · zentex', 'Terms for zent7x.com: content ownership, open source licenses, and authorized security work only.', 'A short note, not a novel', [
      'The writing and layout on zent7x.com belong to Adeeb Bashir unless a license on a linked repo says otherwise.',
      'Open source projects linked from this site keep their own licenses. Read those before you use the code.',
      'Consulting starts only after a written yes. An email is not a contract. A quote in writing is the start of a scope.',
      'Security work is authorized work only. Do not treat this page as an invitation to test my systems, or anyone else’s, without a scope.',
      `Contact: ${mail}`,
    ]),
  };
  for (const post of posts) pages[`blog/${post.slug}`] = postPage(post);
  return pages;
}

export const renderNotFound = () => simple('', 'Page not found · zentex', 'This page does not exist on zent7x.com.', 'This path does not exist', [
  'The page you want is not on this site.',
  '<a href="/">Back home</a>, or look through <a href="/blog">the writing</a> and <a href="/projects">the projects</a>.',
]);

const xml = (value) => esc(value).replace(/'/g, '&apos;');

export function renderFeed() {
  const utc = (iso) => new Date(iso).toUTCString();
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>zentex · Writing</title>
    <link>${origin}/blog</link>
    <atom:link href="${origin}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Writing by Adeeb Bashir (zentex).</description>
    <language>en</language>
    <lastBuildDate>${utc(posts.map((post) => post.modified).sort().at(-1))}</lastBuildDate>
${posts.map((post) => `    <item>
      <title>${xml(post.title)}</title>
      <link>${origin}/blog/${post.slug}</link>
      <guid isPermaLink="true">${origin}/blog/${post.slug}</guid>
      <pubDate>${utc(post.date)}</pubDate>
      <description>${xml(article(post.body, true))}</description>
    </item>`).join('\n')}
  </channel>
</rss>
`;
}

export function renderSitemap() {
  const entries = [
    ['/', homeModified], ['/projects', projectsModified],
    ['/blog', posts.map((post) => post.modified).sort().at(-1)],
    ...posts.map((post) => [`/blog/${post.slug}`, post.modified]),
    // Served by their own repositories under this domain.
    ['/terminal-fenster/'], ['/codemap/'], ['/tally/'],
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(([path, modified]) => `  <url><loc>${origin}${path}</loc>${modified ? `<lastmod>${modified}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
}

const facts = `# Adeeb Bashir (zentex)

> ${bio}

- Name: Adeeb Bashir
- Also known as: zentex (alias), zent7x (handle on GitHub and X)
- Location: Kashmir, India
- Work: founder of warm.run and routing.run, security researcher on authorized engagements, open-source developer
- Main languages: Rust and TypeScript
- Website: ${origin}/
- GitHub: https://github.com/zent7x
- X: https://x.com/zent7x
- LinkedIn: https://www.linkedin.com/in/adeeb-ahmad-555131340/
- Email: ${email}

zentex here is a person, unrelated to the companies and products that share the name.

## Ventures
${ventures.map((venture) => `- [${venture.name}](${venture.url}): ${venture.summary} ${venture.status}.`).join('\n')}
`;

export const renderLlms = () => `${facts}
## Open-source projects
${projects.map((project) => `- [${project.name}](${origin}/projects#${project.id}): ${project.summary} ${project.language}, MIT. Source: ${repo(project)}`).join('\n')}

## Writing
${posts.map((post) => `- [${post.title}](${origin}/blog/${post.slug}): ${post.summary}`).join('\n')}

## More
- [Full text of this site](${origin}/llms-full.txt): every project description and article in one file.
- [RSS feed](${origin}/feed.xml)
`;

const absoluteLinks = (text) => text.replace(/\]\(\//g, `](${origin}/`);

export const renderLlmsFull = () => `${facts}
## Open-source projects

${projects.map((project) => `### ${project.name}

${[project.summary, ...project.body].join('\n\n')}

${project.install ? `Install or run (${project.installNote}): \`${project.install}\`\n\n` : ''}Language: ${project.language}. License: MIT. Source: ${repo(project)}`).join('\n\n')}

${posts.map((post) => `## Article: ${post.title}

By Adeeb Bashir. Published ${post.date}. ${origin}/blog/${post.slug}

${post.body.map((block) => absoluteLinks(isHeading(block) ? `#${block}` : block)).join('\n\n')}`).join('\n\n')}
`;
