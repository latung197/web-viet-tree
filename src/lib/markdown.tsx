import React from 'react';
import {ResilientImage} from '../components/ResilientImage';

export interface MarkdownFrontmatter {
  title: string;
  slug: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  summary: string;
  coverImage?: string;
  featured?: boolean;
}

export interface MarkdownHeading {
  level: 2 | 3;
  text: string;
  id: string;
}

export interface ParsedMarkdownDocument {
  frontmatter: MarkdownFrontmatter;
  content: string;
  plainText: string;
  headings: MarkdownHeading[];
}

export function slugifyVietnamese(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function sanitizeHref(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('#') || trimmed.startsWith('/')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    ) {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function parseFrontmatter(raw: string): {
  meta: Record<string, string | boolean>;
  body: string;
} {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return {meta: {}, body: normalized};
  }

  const [, yamlBlock, body] = match;
  const meta: Record<string, string | boolean> = {};

  for (const line of yamlBlock.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;

    const key = trimmed.slice(0, colonIdx).trim();
    let value = trimmed.slice(colonIdx + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (value === 'true') {
      meta[key] = true;
    } else if (value === 'false') {
      meta[key] = false;
    } else {
      meta[key] = value;
    }
  }

  return {meta, body: body.trim()};
}

export function extractHeadings(markdown: string): MarkdownHeading[] {
  const headings: MarkdownHeading[] = [];
  for (const line of markdown.split('\n')) {
    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (!match) continue;
    const level = match[1].length as 2 | 3;
    const text = match[2].trim();
    headings.push({
      level,
      text,
      id: slugifyVietnamese(text),
    });
  }
  return headings;
}

export function markdownToPlainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/^\|/gm, ' ')
    .replace(/\|/g, ' ')
    .replace(/^[-*_]{3,}$/gm, ' ')
    .replace(/^[\s]*[-*+]\s+/gm, ' ')
    .replace(/^[\s]*\d+\.\s+/gm, ' ')
    .replace(/[*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseMarkdownDocument(
  raw: string,
  fallbackSlug: string,
): ParsedMarkdownDocument {
  const {meta, body} = parseFrontmatter(raw);
  const title =
    typeof meta.title === 'string' && meta.title.trim()
      ? meta.title.trim()
      : 'Bài viết VietTree';
  const slug =
    typeof meta.slug === 'string' && meta.slug.trim()
      ? meta.slug.trim()
      : fallbackSlug;

  const frontmatter: MarkdownFrontmatter = {
    title,
    slug,
    date: typeof meta.date === 'string' ? meta.date : '2026-11-01',
    author:
      typeof meta.author === 'string' ? meta.author : 'Ban Biên Tập VietTree',
    category:
      typeof meta.category === 'string' ? meta.category : 'Kiến thức Gia phả',
    readTime:
      typeof meta.readTime === 'string' ? meta.readTime : '4 phút đọc',
    summary: typeof meta.summary === 'string' ? meta.summary : '',
    coverImage:
      typeof meta.coverImage === 'string' ? meta.coverImage : undefined,
    featured: Boolean(meta.featured),
  };

  return {
    frontmatter,
    content: body,
    plainText: markdownToPlainText(body),
    headings: extractHeadings(body),
  };
}

function normalizeForMatch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

function renderHighlightedText(
  text: string,
  highlightQuery?: string,
): React.ReactNode {
  if (!highlightQuery || highlightQuery.trim().length < 2) {
    return text;
  }

  const normalizedText = normalizeForMatch(text);
  const normalizedQuery = normalizeForMatch(highlightQuery.trim());
  const firstIdx = normalizedText.indexOf(normalizedQuery);
  if (firstIdx === -1) return text;

  const parts: React.ReactNode[] = [];
  let cursor = 0;
  let searchFrom = 0;
  let keyCounter = 0;

  while (searchFrom < normalizedText.length) {
    const matchIdx = normalizedText.indexOf(normalizedQuery, searchFrom);
    if (matchIdx === -1) break;

    if (matchIdx > cursor) {
      parts.push(text.slice(cursor, matchIdx));
    }

    const matchEnd = matchIdx + normalizedQuery.length;
    parts.push(
      <mark
        key={`hl-${keyCounter++}`}
        className="rounded-sm bg-[#B93822]/15 px-0.5 font-semibold text-[#9C2C19]"
      >
        {text.slice(matchIdx, matchEnd)}
      </mark>,
    );

    cursor = matchEnd;
    searchFrom = matchEnd;
  }

  if (cursor < text.length) {
    parts.push(text.slice(cursor));
  }

  return parts;
}

function renderInlineTokens(
  line: string,
  highlightQuery?: string,
): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  const pattern =
    /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = pattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(
        <React.Fragment key={`txt-${keyIdx++}`}>
          {renderHighlightedText(line.slice(lastIndex, match.index), highlightQuery)}
        </React.Fragment>,
      );
    }

    const token = match[0];

    if (token.startsWith('**') && token.endsWith('**')) {
      tokens.push(
        <strong key={`strong-${keyIdx++}`} className="font-semibold text-[#1A1815]">
          {renderHighlightedText(token.slice(2, -2), highlightQuery)}
        </strong>,
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      tokens.push(
        <em key={`em-${keyIdx++}`} className="italic text-[#3E3932]">
          {renderHighlightedText(token.slice(1, -1), highlightQuery)}
        </em>,
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      tokens.push(
        <code
          key={`code-${keyIdx++}`}
          className="rounded border border-[#E4DFD3] bg-[#F2EFE7] px-1.5 py-0.5 font-mono text-[0.85em] text-[#9C2C19]"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, rawHref] = linkMatch;
        const safeHref = sanitizeHref(rawHref);
        if (safeHref) {
          const isExternal = safeHref.startsWith('http');
          tokens.push(
            <a
              key={`link-${keyIdx++}`}
              href={safeHref}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="font-medium text-[#B93822] underline decoration-[#B93822]/40 underline-offset-4 transition-colors hover:text-[#9C2C19] hover:decoration-[#9C2C19]"
            >
              {renderHighlightedText(label, highlightQuery)}
            </a>,
          );
        } else {
          tokens.push(
            <span key={`badlink-${keyIdx++}`}>
              {renderHighlightedText(label, highlightQuery)}
            </span>,
          );
        }
      }
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push(
      <React.Fragment key={`tail-${keyIdx++}`}>
        {renderHighlightedText(line.slice(lastIndex), highlightQuery)}
      </React.Fragment>,
    );
  }

  return tokens;
}

interface SafeMarkdownRendererProps {
  markdown: string;
  highlightQuery?: string;
  compact?: boolean;
}

export function SafeMarkdownRenderer({
  markdown,
  highlightQuery,
  compact = false,
}: SafeMarkdownRendererProps) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];

  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      blocks.push(
        <pre
          key={`pre-${blockKey++}`}
          className="my-6 overflow-x-auto rounded-xl border border-[#E4DFD3] bg-[#F2EFE7] p-4 font-mono text-xs leading-relaxed text-[#1A1815]"
        >
          <code>{codeLines.join('\n')}</code>
        </pre>,
      );
      continue;
    }

    // Standalone Markdown image: ![alt](src)
    const imageMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imageMatch) {
      const [, altText, rawSrc] = imageMatch;
      const safeSrc = sanitizeHref(rawSrc);
      if (safeSrc) {
        blocks.push(
          <figure
            key={`img-${blockKey++}`}
            className="my-7 overflow-hidden rounded-xl border border-[#E4DFD3] bg-white"
          >
            <ResilientImage
              src={safeSrc}
              alt={altText || 'Hình minh họa bài viết VietTree'}
              aspectClass="aspect-[4/3]"
              fallbackTitle={altText || 'VietTree'}
              className="aspect-[4/3] w-full object-cover"
            />
            {altText && (
              <figcaption className="border-t border-[#E4DFD3] px-4 py-2.5 font-display text-xs italic text-[#57534E]">
                {altText}
              </figcaption>
            )}
          </figure>,
        );
      }
      i++;
      continue;
    }

    // Horizontal rule
    if (/^[-*_]{3,}$/.test(trimmed)) {
      blocks.push(
        <hr
          key={`hr-${blockKey++}`}
          className="my-8 border-0 border-t border-[#E4DFD3]"
        />,
      );
      i++;
      continue;
    }

    // Headings
    const headingMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2].trim();
      const id = slugifyVietnamese(text);

      if (level === 1) {
        blocks.push(
          <h2
            key={`h1-${blockKey++}`}
            id={id}
            className={
              compact
                ? 'mt-4 mb-1.5 font-display text-lg font-semibold text-[#1A1815]'
                : 'mt-8 mb-4 font-display text-2xl font-semibold tracking-tight text-[#1A1815] sm:text-3xl'
            }
          >
            {renderInlineTokens(text, highlightQuery)}
          </h2>,
        );
      } else if (level === 2) {
        blocks.push(
          <h2
            key={`h2-${blockKey++}`}
            id={id}
            className={
              compact
                ? 'mt-4 mb-1 text-[15px] font-semibold text-[#1A1815]'
                : 'mt-9 mb-3.5 border-b border-[#E4DFD3]/70 pb-2 font-display text-xl font-semibold tracking-tight text-[#1A1815] sm:text-2xl'
            }
          >
            {renderInlineTokens(text, highlightQuery)}
          </h2>,
        );
      } else {
        blocks.push(
          <h3
            key={`h3-${blockKey++}`}
            id={id}
            className={
              compact
                ? 'mt-3 mb-1 text-sm font-semibold text-[#1A1815]'
                : 'mt-6 mb-2.5 text-lg font-semibold text-[#1A1815]'
            }
          >
            {renderInlineTokens(text, highlightQuery)}
          </h3>,
        );
      }
      i++;
      continue;
    }

    // Blockquote (subtle top & bottom hairline rules, no thick left accent border)
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(
        <blockquote
          key={`quote-${blockKey++}`}
          className={
            compact
              ? 'my-3.5 border-y border-[#E4DFD3] bg-[#F2EFE7]/55 px-4 py-2.5 text-xs leading-relaxed text-[#2C2824] sm:text-sm'
              : 'my-7 border-y border-[#E4DFD3] bg-[#F2EFE7]/55 px-5 py-5 font-display text-lg italic leading-relaxed text-[#2C2824]'
          }
        >
          {renderInlineTokens(quoteLines.join(' '), highlightQuery)}
        </blockquote>,
      );
      continue;
    }

    // Markdown table
    if (
      trimmed.startsWith('|') &&
      i + 1 < lines.length &&
      /^\|[\s:|-]+\|/.test(lines[i + 1].trim())
    ) {
      const parseCells = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim());

      const headers = parseCells(trimmed);
      i += 2; // skip header and separator row
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseCells(lines[i]));
        i++;
      }

      blocks.push(
        <div
          key={`table-${blockKey++}`}
          className="my-6 overflow-x-auto rounded-xl border border-[#E4DFD3] bg-white"
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E4DFD3] bg-[#F2EFE7]/70">
                {headers.map((head, idx) => (
                  <th
                    key={`th-${idx}`}
                    className="px-4 py-3 font-semibold text-[#1A1815]"
                  >
                    {renderInlineTokens(head, highlightQuery)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4DFD3]/70">
              {rows.map((row, rIdx) => (
                <tr key={`tr-${rIdx}`} className="hover:bg-[#FAF8F3]/60">
                  {row.map((cell, cIdx) => (
                    <td
                      key={`td-${rIdx}-${cIdx}`}
                      className="px-4 py-3 text-[#44403C]"
                    >
                      {renderInlineTokens(cell, highlightQuery)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Unordered list
    if (/^[-*+]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ''));
        i++;
      }
      blocks.push(
        <ul
          key={`ul-${blockKey++}`}
          className={
            compact
              ? 'my-2 space-y-1.5 pl-5 text-sm text-[#3E3932] marker:text-[#B93822] list-disc'
              : 'my-4 space-y-2.5 pl-5 text-[#3E3932] marker:text-[#B93822] list-disc'
          }
        >
          {items.map((item, idx) => (
            <li key={`li-${idx}`} className="leading-relaxed">
              {renderInlineTokens(item, highlightQuery)}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push(
        <ol
          key={`ol-${blockKey++}`}
          className={
            compact
              ? 'my-2 space-y-1.5 pl-5 text-sm text-[#3E3932] marker:font-semibold marker:text-[#17594A] list-decimal'
              : 'my-4 space-y-2.5 pl-5 text-[#3E3932] marker:font-semibold marker:text-[#17594A] list-decimal'
          }
        >
          {items.map((item, idx) => (
            <li key={`oli-${idx}`} className="leading-relaxed">
              {renderInlineTokens(item, highlightQuery)}
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    // Standard paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,3}\s|>|```|[-*+]\s|\d+\.\s|\||[-*_]{3,}$|!\[[^\]]*\]\([^)]+\)$)/.test(
        lines[i].trim(),
      )
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p
        key={`p-${blockKey++}`}
        className={
          compact
            ? 'my-1.5 text-sm leading-relaxed text-[#44403C]'
            : 'my-4 text-[16px] leading-[1.75] text-[#3E3932]'
        }
      >
        {renderInlineTokens(paraLines.join(' '), highlightQuery)}
      </p>,
    );
  }

  return <div className="max-w-none">{blocks}</div>;
}
