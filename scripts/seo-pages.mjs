// Sinh trang HTML tĩnh cho từng bài viết và từng bài hướng dẫn, cùng sitemap.xml,
// để Google đọc và xếp hạng được từng bài (trang chủ chỉ mở bài trong cửa sổ nổi).
// Chạy sau khi Vite dựng xong: đọc src/content, ghi vào dist.
import fs from 'fs';
import path from 'path';

const SITE = 'https://viettree.io.vn';
const BRAND = 'VietTree';
const LOGO = '/assets/hinh-anh/logo-viettree.png';
const DEFAULT_IMAGE = '/assets/hinh-anh/giao-dien-cay-gia-pha-viettree.png';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function parseFrontmatter(raw) {
  const text = raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return {meta: {}, body: text};
  const meta = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i < 1) continue;
    let v = line.slice(i + 1).trim();
    if (/^".*"$/.test(v) || /^'.*'$/.test(v)) v = v.slice(1, -1);
    meta[line.slice(0, i).trim()] = v;
  }
  return {meta, body: m[2]};
}

function safeHref(url) {
  const u = String(url).trim();
  if (/^(https?:\/\/|\/|#|mailto:)/i.test(u)) return u;
  return null;
}

function inline(s) {
  let out = esc(s);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => {
    const h = safeHref(src.replace(/&amp;/g, '&'));
    return h ? `<img src="${esc(h)}" alt="${alt}" loading="lazy">` : '';
  });
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, href) => {
    const h = safeHref(href.replace(/&amp;/g, '&'));
    if (!h) return t;
    const ext = /^https?:/i.test(h) && !h.startsWith(SITE);
    return `<a href="${esc(h)}"${ext ? ' rel="noopener" target="_blank"' : ''}>${t}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return out;
}

export function slugify(input) {
  return String(input)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Đủ cho nội dung bài viết của trang: tiêu đề, đoạn, danh sách, trích dẫn, bảng, ảnh.
export function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let i = 0;
  const isBlockStart = (l) => /^(#{2,4} |> |[-*] |\d+\. |\|)/.test(l) || /^!\[/.test(l);
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    let m;
    if ((m = line.match(/^(#{2,4}) (.*)$/))) {
      const level = m[1].length;
      const text = m[2].trim();
      html.push(`<h${level} id="${slugify(text)}">${inline(text)}</h${level}>`);
      i++;
    } else if (/^> /.test(line)) {
      const buf = [];
      while (i < lines.length && /^>/.test(lines[i])) buf.push(lines[i++].replace(/^> ?/, ''));
      html.push(`<blockquote><p>${inline(buf.join(' '))}</p></blockquote>`);
    } else if (/^[-*] /.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*] /.test(lines[i])) items.push(lines[i++].replace(/^[-*] /, ''));
      html.push(`<ul>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</ul>`);
    } else if (/^\d+\. /.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\. /, ''));
      html.push(`<ol>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</ol>`);
    } else if (/^\|/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const head = cells(rows[0]);
      const body = rows.slice(rows[1] && /^\|[\s:|-]+\|?$/.test(rows[1]) ? 2 : 1).map(cells);
      html.push(
        `<div class="table"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body
          .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`,
      );
    } else if (/^!\[[^\]]*\]\([^)]+\)\s*$/.test(line)) {
      const im = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)/);
      const h = safeHref(im[2]);
      if (h) html.push(`<figure><img src="${esc(h)}" alt="${esc(im[1])}" loading="lazy"><figcaption>${esc(im[1])}</figcaption></figure>`);
      i++;
    } else {
      const buf = [];
      while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) buf.push(lines[i++].trim());
      if (!buf.length) buf.push(lines[i++].trim());
      html.push(`<p>${inline(buf.join(' '))}</p>`);
    }
  }
  return html.join('\n');
}

function plainText(md) {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function readDocs(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => ({file: f, ...parseFrontmatter(fs.readFileSync(path.join(dir, f), 'utf8'))}));
}

function absUrl(p) {
  return p.startsWith('http') ? p : SITE + p;
}

const CSS = `
:root{--bg:#FAF8F3;--paper:#fff;--ink:#1A1815;--muted:#57534E;--line:#E4DFD3;--red:#B93822;--red2:#9C2C19;--green:#17594A}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Plus Jakarta Sans",-apple-system,"Segoe UI",sans-serif;font-size:18px;line-height:1.75}
a{color:var(--red)}a:hover{color:var(--red2)}
header.top{border-bottom:1px solid var(--line);background:rgba(250,248,243,.96)}
.wrap{max-width:820px;margin:0 auto;padding:0 20px}
.bar{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px}
.brand{display:flex;align-items:center;gap:10px;font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:22px;color:var(--ink);text-decoration:none}
.brand img{width:36px;height:36px;border-radius:8px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 18px;border-radius:10px;background:var(--red);color:#fff;font-weight:600;text-decoration:none;font-size:16px}
.btn:hover{background:var(--red2);color:#fff}
.crumbs{font-size:15px;color:var(--muted);margin:24px 0 8px}
.crumbs a{color:var(--muted)}
h1{font-family:"Playfair Display",Georgia,serif;font-size:clamp(30px,5vw,42px);line-height:1.2;margin:8px 0 12px}
h2{font-family:"Playfair Display",Georgia,serif;font-size:27px;line-height:1.3;margin:40px 0 10px}
h3{font-size:21px;margin:28px 0 8px}
.meta{color:var(--muted);font-size:15px;margin-bottom:20px}
.lead{font-size:20px;color:var(--muted)}
.cover{width:100%;height:auto;border-radius:14px;border:1px solid var(--line);margin:8px 0 12px}
article img{max-width:100%;height:auto;border-radius:12px;border:1px solid var(--line)}
figure{margin:24px 0}figcaption{font-size:15px;color:var(--muted);margin-top:6px}
blockquote{margin:24px 0;padding:14px 20px;border-left:4px solid var(--green);background:#F2EFE7;border-radius:0 10px 10px 0}
blockquote p{margin:0}
code{font-family:"JetBrains Mono",monospace;font-size:.85em;background:#F2EFE7;padding:2px 6px;border-radius:6px}
.table{overflow-x:auto;margin:20px 0}
table{border-collapse:collapse;width:100%;font-size:16px;background:var(--paper)}
th,td{border:1px solid var(--line);padding:10px 12px;text-align:left;vertical-align:top}
th{background:#F2EFE7}
.cta{margin:40px 0;padding:24px;border:1px solid var(--line);border-radius:14px;background:var(--paper)}
.cta h2{margin-top:0;font-size:24px}
.list{list-style:none;padding:0;margin:0}
.list li{border-top:1px solid var(--line);padding:18px 0}
.list a.t{font-family:"Playfair Display",Georgia,serif;font-size:22px;font-weight:600;color:var(--ink);text-decoration:none}
.list a.t:hover{color:var(--red)}
.list p{margin:6px 0 0;color:var(--muted);font-size:16px}
footer{border-top:1px solid var(--line);margin-top:48px;padding:24px 0;color:var(--muted);font-size:15px}
footer nav a{margin-right:16px}
`;

function layout({title, description, canonical, image, type = 'website', jsonLd = [], body, noindex = false}) {
  const img = absUrl(image || DEFAULT_IMAGE);
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta property="og:type" content="${type}">
<meta property="og:locale" content="vi_VN">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(img)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(img)}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap">
<style>${CSS.replace(/\n/g, '')}</style>
${jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<header class="top"><div class="wrap bar">
<a class="brand" href="/"><img src="${LOGO}" alt="Logo ${BRAND}" width="36" height="36">${BRAND}</a>
<a class="btn" href="/#tai-ve">Tải phần mềm miễn phí</a>
</div></header>
<main class="wrap">
${body}
</main>
<footer><div class="wrap">
<nav><a href="/">Trang chủ</a><a href="/bai-viet/">Bài viết</a><a href="/huong-dan/">Hướng dẫn sử dụng</a><a href="/#bang-gia">Bảng giá</a><a href="/#tai-ve">Tải phần mềm</a></nav>
<p>${BRAND} – phần mềm quản lý gia phả, vẽ cây gia phả dòng họ chạy ngoại tuyến trên máy tính Windows. © ${new Date().getFullYear()} ${BRAND}</p>
</div></footer>
</body>
</html>
`;
}

const CTA = `<section class="cta">
<h2>Lập gia phả dòng họ ngay trên máy tính của bạn</h2>
<p>VietTree chạy hoàn toàn ngoại tuyến trên Windows 10/11: vẽ cây gia phả nhiều đời, tự tính ngày giỗ âm lịch, xem cách xưng hô giữa hai người, in phả đồ khổ lớn. Gói Miễn phí dùng tới 100 thành viên.</p>
<p><a class="btn" href="/#tai-ve">Tải VietTree miễn phí</a></p>
</section>`;

function organization() {
  return {'@type': 'Organization', name: BRAND, url: SITE, logo: {'@type': 'ImageObject', url: absUrl(LOGO)}};
}

function breadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, url], i) => ({'@type': 'ListItem', position: i + 1, name, item: url})),
  };
}

function write(distDir, rel, html) {
  const file = path.join(distDir, rel, 'index.html');
  fs.mkdirSync(path.dirname(file), {recursive: true});
  fs.writeFileSync(file, html);
}

function trimDesc(s, max = 158) {
  const t = String(s || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')) + '…';
}

export function buildSeoPages(rootDir, distDir) {
  const today = new Date().toISOString().slice(0, 10);
  const posts = readDocs(path.join(rootDir, 'src/content/posts'))
    .map((d) => ({
      ...d,
      slug: d.meta.slug || d.file.replace(/\.md$/, ''),
      date: d.meta.date || today,
      updated: d.meta.updated || d.meta.date || today,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
  const guides = readDocs(path.join(rootDir, 'src/content/guides'))
    .map((d) => ({...d, id: d.meta.id || d.file.replace(/\.md$/, ''), order: Number(d.meta.order) || 99}))
    .sort((a, b) => a.order - b.order);

  const urls = [{loc: `${SITE}/`, lastmod: today, priority: '1.0'}];

  // Bài viết
  for (const p of posts) {
    const url = `${SITE}/bai-viet/${p.slug}/`;
    const title = p.meta.seoTitle || `${p.meta.title} | ${BRAND}`;
    const description = trimDesc(p.meta.description || p.meta.summary || plainText(p.body));
    const image = p.meta.coverImage || DEFAULT_IMAGE;
    const words = plainText(p.body).split(' ').length;
    const others = posts.filter((o) => o.slug !== p.slug);
    const related = [
      ...others.filter((o) => o.meta.category === p.meta.category),
      ...others.filter((o) => o.meta.category !== p.meta.category),
    ].slice(0, 4);
    const body = `<nav class="crumbs" aria-label="Đường dẫn"><a href="/">Trang chủ</a> › <a href="/bai-viet/">Bài viết</a> › ${esc(p.meta.category || '')}</nav>
<article>
<h1>${esc(p.meta.title)}</h1>
<p class="meta">${esc(p.meta.category || '')} · <time datetime="${esc(p.date)}">${esc(p.date.split('-').reverse().join('/'))}</time> · ${esc(p.meta.readTime || '')} · ${esc(p.meta.author || BRAND)}</p>
<p class="lead">${esc(p.meta.summary || '')}</p>
<img class="cover" src="${esc(image)}" alt="${esc(p.meta.title)}" width="1200" height="675">
${markdownToHtml(p.body)}
</article>
${CTA}
<section><h2>Bài viết liên quan</h2><ul class="list">${related
      .map((o) => `<li><a class="t" href="/bai-viet/${esc(o.slug)}/">${esc(o.meta.title)}</a><p>${esc(o.meta.summary || '')}</p></li>`)
      .join('')}</ul></section>`;
    const jsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: p.meta.title,
        description,
        image: [absUrl(image)],
        datePublished: p.date,
        dateModified: p.updated,
        inLanguage: 'vi-VN',
        wordCount: words,
        articleSection: p.meta.category,
        author: p.meta.author ? {'@type': 'Person', name: p.meta.author} : organization(),
        publisher: organization(),
        mainEntityOfPage: {'@type': 'WebPage', '@id': url},
      },
      breadcrumb([['Trang chủ', `${SITE}/`], ['Bài viết', `${SITE}/bai-viet/`], [p.meta.title, url]]),
    ];
    write(distDir, `bai-viet/${p.slug}`, layout({title, description, canonical: url, image, type: 'article', jsonLd, body}));
    urls.push({loc: url, lastmod: p.updated, priority: '0.8'});
  }

  const postIndexUrl = `${SITE}/bai-viet/`;
  write(
    distDir,
    'bai-viet',
    layout({
      title: `Bài viết về gia phả: cách lập gia phả, ngày giỗ, xưng hô | ${BRAND}`,
      description:
        'Kinh nghiệm lập gia phả dòng họ, cách tính ngày giỗ âm lịch, cách xưng hô trong họ, số hóa tư liệu và in phả đồ khổ lớn treo nhà thờ họ.',
      canonical: postIndexUrl,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Bài viết về gia phả',
          url: postIndexUrl,
          inLanguage: 'vi-VN',
          hasPart: posts.map((p) => ({'@type': 'BlogPosting', headline: p.meta.title, url: `${SITE}/bai-viet/${p.slug}/`})),
        },
        breadcrumb([['Trang chủ', `${SITE}/`], ['Bài viết', postIndexUrl]]),
      ],
      body: `<nav class="crumbs" aria-label="Đường dẫn"><a href="/">Trang chủ</a> › Bài viết</nav>
<h1>Bài viết về gia phả và dòng họ</h1>
<p class="lead">Kinh nghiệm lập gia phả, tính ngày giỗ âm lịch, xưng hô trong họ, số hóa tư liệu và in phả đồ treo nhà thờ họ.</p>
<ul class="list">${posts
        .map((p) => `<li><a class="t" href="/bai-viet/${esc(p.slug)}/">${esc(p.meta.title)}</a><p>${esc(p.meta.summary || '')}</p></li>`)
        .join('')}</ul>${CTA}`,
    }),
  );
  urls.push({loc: postIndexUrl, lastmod: posts[0]?.updated || today, priority: '0.7'});

  // Hướng dẫn sử dụng
  for (const g of guides) {
    const url = `${SITE}/huong-dan/${g.id}/`;
    const title = g.meta.seoTitle || `${g.meta.title} | Hướng dẫn ${BRAND}`;
    const description = trimDesc(g.meta.summary || plainText(g.body));
    const idx = guides.indexOf(g);
    const prev = guides[idx - 1];
    const next = guides[idx + 1];
    const steps = [...g.body.matchAll(/^## (.+)$/gm)].map((m) => m[1].replace(/^\d+\.\s*/, '').replace(/\*\*/g, ''));
    const related = posts.find((p) => p.slug === g.meta.relatedPostSlug);
    const body = `<nav class="crumbs" aria-label="Đường dẫn"><a href="/">Trang chủ</a> › <a href="/huong-dan/">Hướng dẫn sử dụng</a> › Chương ${esc(g.meta.number || '')}</nav>
<article>
<h1>${esc(g.meta.title)}</h1>
<p class="meta">Chương ${esc(g.meta.number || '')} · ${esc(g.meta.duration || '')}</p>
<p class="lead">${esc(g.meta.summary || '')}</p>
${markdownToHtml(g.body)}
${related ? `<p>Đọc thêm: <a href="/bai-viet/${esc(related.slug)}/">${esc(related.meta.title)}</a></p>` : ''}
<p>${prev ? `<a href="/huong-dan/${esc(prev.id)}/">← ${esc(prev.meta.title)}</a>` : ''}${prev && next ? ' · ' : ''}${next ? `<a href="/huong-dan/${esc(next.id)}/">${esc(next.meta.title)} →</a>` : ''}</p>
</article>
${CTA}`;
    const jsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: g.meta.title,
        description,
        inLanguage: 'vi-VN',
        image: absUrl(DEFAULT_IMAGE),
        step: steps.map((s, i) => ({'@type': 'HowToStep', position: i + 1, name: s, url: `${url}#${slugify(g.body.match(/^## (.+)$/gm)[i].slice(3))}`})),
      },
      breadcrumb([['Trang chủ', `${SITE}/`], ['Hướng dẫn sử dụng', `${SITE}/huong-dan/`], [g.meta.title, url]]),
    ];
    write(distDir, `huong-dan/${g.id}`, layout({title, description, canonical: url, jsonLd, body}));
    urls.push({loc: url, lastmod: today, priority: '0.7'});
  }

  const guideIndexUrl = `${SITE}/huong-dan/`;
  write(
    distDir,
    'huong-dan',
    layout({
      title: `Hướng dẫn sử dụng phần mềm gia phả ${BRAND} từng bước`,
      description:
        'Hướng dẫn từng bước: tải và cài đặt VietTree, tạo dòng họ, thêm thành viên trên cây gia phả, tính ngày giỗ âm lịch, in phả đồ và sao lưu dữ liệu.',
      canonical: guideIndexUrl,
      jsonLd: [breadcrumb([['Trang chủ', `${SITE}/`], ['Hướng dẫn sử dụng', guideIndexUrl]])],
      body: `<nav class="crumbs" aria-label="Đường dẫn"><a href="/">Trang chủ</a> › Hướng dẫn sử dụng</nav>
<h1>Hướng dẫn sử dụng phần mềm gia phả VietTree</h1>
<p class="lead">Năm chương ngắn, từ lúc tải phần mềm tới lúc in phả đồ và sao lưu dữ liệu.</p>
<ul class="list">${guides
        .map((g) => `<li><a class="t" href="/huong-dan/${esc(g.id)}/">${esc(g.meta.title)}</a><p>${esc(g.meta.summary || '')}</p></li>`)
        .join('')}</ul>${CTA}`,
    }),
  );
  urls.push({loc: guideIndexUrl, lastmod: today, priority: '0.7'});

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
  return {posts: posts.length, guides: guides.length, urls: urls.length};
}
