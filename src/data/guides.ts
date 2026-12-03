import {
  extractHeadings,
  markdownToPlainText,
  parseFrontmatter,
  sanitizeHref,
  type MarkdownHeading,
} from '../lib/markdown';

export interface GuideShortcut {
  keys: string;
  action: string;
}

export interface GuideStep {
  order: number;
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  duration: string;
  content: string;
  plainText: string;
  headings: MarkdownHeading[];
  shortcuts: GuideShortcut[];
  relatedPostSlug?: string;
  youtubeUrl?: string;
  youtubeTitle?: string;
  fileName: string;
}

const rawGuideFiles = import.meta.glob<string>('/src/content/guides/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function parseShortcuts(raw?: string | boolean): GuideShortcut[] {
  if (typeof raw !== 'string' || !raw.trim()) return [];
  return raw
    .split('|')
    .map((entry) => {
      const idx = entry.indexOf('=');
      if (idx === -1) return null;
      const keys = entry.slice(0, idx).trim();
      const action = entry.slice(idx + 1).trim();
      if (!keys || !action) return null;
      return {keys, action};
    })
    .filter((item): item is GuideShortcut => item !== null);
}

export const GUIDE_STEPS: GuideStep[] = Object.entries(rawGuideFiles)
  .map(([filePath, rawContent], index) => {
    const fileName = filePath.split('/').pop() ?? `guide-${index + 1}.md`;
    const fallbackId = fileName.replace(/\.md$/, '');
    const {meta, body} = parseFrontmatter(rawContent);

    const parsedOrder =
      typeof meta.order === 'string' && !Number.isNaN(Number(meta.order))
        ? Number(meta.order)
        : index + 1;

    const paddedNumber =
      typeof meta.number === 'string' && meta.number.trim()
        ? meta.number.trim()
        : String(parsedOrder).padStart(2, '0');

    const title =
      typeof meta.title === 'string' && meta.title.trim()
        ? meta.title.trim()
        : fallbackId;

    const shortTitle =
      typeof meta.shortTitle === 'string' && meta.shortTitle.trim()
        ? meta.shortTitle.trim()
        : `${paddedNumber}. ${title}`;

    const rawYoutube =
      typeof meta.youtubeUrl === 'string' ? sanitizeHref(meta.youtubeUrl) : null;

    return {
      order: parsedOrder,
      id:
        typeof meta.id === 'string' && meta.id.trim()
          ? meta.id.trim()
          : fallbackId,
      number: paddedNumber,
      title,
      shortTitle,
      summary: typeof meta.summary === 'string' ? meta.summary.trim() : '',
      duration:
        typeof meta.duration === 'string' && meta.duration.trim()
          ? meta.duration.trim()
          : '4 phút thực hành',
      content: body,
      plainText: markdownToPlainText(body),
      headings: extractHeadings(body),
      shortcuts: parseShortcuts(meta.shortcuts),
      relatedPostSlug:
        typeof meta.relatedPostSlug === 'string' && meta.relatedPostSlug.trim()
          ? meta.relatedPostSlug.trim()
          : undefined,
      youtubeUrl: rawYoutube ?? undefined,
      youtubeTitle:
        typeof meta.youtubeTitle === 'string' && meta.youtubeTitle.trim()
          ? meta.youtubeTitle.trim()
          : `Video hướng dẫn: ${title}`,
      fileName,
    };
  })
  .sort((a, b) => a.order - b.order || a.fileName.localeCompare(b.fileName));
