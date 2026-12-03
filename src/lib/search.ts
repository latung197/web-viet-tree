import {ALL_POSTS, type BlogPost} from '../data/posts';
import {GUIDE_STEPS, type GuideStep} from '../data/guides';

export function normalizeVietnamese(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export interface SearchSnippet {
  before: string;
  match: string;
  after: string;
}

export interface SearchResultItem {
  id: string;
  type: 'post' | 'guide';
  title: string;
  category: string;
  score: number;
  snippet: SearchSnippet | null;
  post?: BlogPost;
  guide?: GuideStep;
}

function buildSnippet(sourceText: string, query: string): SearchSnippet | null {
  if (!sourceText || !query) return null;
  const normSource = normalizeVietnamese(sourceText);
  const normQuery = normalizeVietnamese(query);
  const idx = normSource.indexOf(normQuery);
  if (idx === -1) return null;

  const contextRadius = 56;
  const start = Math.max(0, idx - contextRadius);
  const end = Math.min(sourceText.length, idx + normQuery.length + contextRadius);

  const prefix = start > 0 ? '…' : '';
  const suffix = end < sourceText.length ? '…' : '';

  return {
    before: prefix + sourceText.slice(start, idx),
    match: sourceText.slice(idx, idx + normQuery.length),
    after: sourceText.slice(idx + normQuery.length, end) + suffix,
  };
}

export function searchMarkdownKnowledge(rawQuery: string): SearchResultItem[] {
  const trimmed = rawQuery.trim();
  if (!trimmed) return [];

  const normQuery = normalizeVietnamese(trimmed);
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const results: SearchResultItem[] = [];

  for (const post of ALL_POSTS) {
    const titleNorm = normalizeVietnamese(post.frontmatter.title);
    const summaryNorm = normalizeVietnamese(post.frontmatter.summary);
    const categoryNorm = normalizeVietnamese(post.frontmatter.category);
    const headingsNorm = normalizeVietnamese(
      post.headings.map((h) => h.text).join(' '),
    );
    const bodyNorm = normalizeVietnamese(post.plainText);

    let score = 0;

    // Exact phrase match bonus
    if (titleNorm.includes(normQuery)) score += 60;
    if (headingsNorm.includes(normQuery)) score += 36;
    if (summaryNorm.includes(normQuery)) score += 28;
    if (categoryNorm.includes(normQuery)) score += 20;
    if (bodyNorm.includes(normQuery)) score += 18;

    // Multi-word token matching
    let matchedAllTokens = true;
    for (const token of tokens) {
      const inDoc =
        titleNorm.includes(token) ||
        headingsNorm.includes(token) ||
        summaryNorm.includes(token) ||
        categoryNorm.includes(token) ||
        bodyNorm.includes(token);
      if (!inDoc) {
        matchedAllTokens = false;
      } else {
        if (titleNorm.includes(token)) score += 10;
        if (headingsNorm.includes(token)) score += 6;
        if (bodyNorm.includes(token)) score += 3;
      }
    }

    if (score > 0 && (matchedAllTokens || score >= 18)) {
      const snippet =
        buildSnippet(post.plainText, trimmed) ??
        buildSnippet(post.frontmatter.summary, trimmed);

      results.push({
        id: `post-${post.frontmatter.slug}`,
        type: 'post',
        title: post.frontmatter.title,
        category: `${post.frontmatter.category} · ${post.frontmatter.readTime}`,
        score,
        snippet,
        post,
      });
    }
  }

  for (const guide of GUIDE_STEPS) {
    const headingsText = guide.headings.map((h) => h.text).join(' ');
    const combinedText = [guide.title, guide.summary, headingsText, guide.plainText]
      .filter(Boolean)
      .join(' ');

    const titleNorm = normalizeVietnamese(guide.title);
    const headingsNorm = normalizeVietnamese(headingsText);
    const bodyNorm = normalizeVietnamese(combinedText);

    let score = 0;
    if (titleNorm.includes(normQuery)) score += 55;
    if (headingsNorm.includes(normQuery)) score += 32;
    if (bodyNorm.includes(normQuery)) score += 20;

    let matchedAllTokens = true;
    for (const token of tokens) {
      if (!bodyNorm.includes(token)) {
        matchedAllTokens = false;
      } else {
        if (titleNorm.includes(token)) score += 10;
        if (headingsNorm.includes(token)) score += 6;
        score += 4;
      }
    }

    if (score > 0 && (matchedAllTokens || score >= 20)) {
      results.push({
        id: `guide-${guide.id}`,
        type: 'guide',
        title: `${guide.number}. ${guide.title}`,
        category: `Hướng dẫn sử dụng · ${guide.duration}`,
        score,
        snippet:
          buildSnippet(guide.plainText, trimmed) ??
          buildSnippet(combinedText, trimmed),
        guide,
      });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}
