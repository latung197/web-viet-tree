import {parseMarkdownDocument, type ParsedMarkdownDocument} from '../lib/markdown';

const rawMarkdownFiles = import.meta.glob<string>('/src/content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export interface BlogPost extends ParsedMarkdownDocument {
  fileName: string;
}

export const ALL_POSTS: BlogPost[] = Object.entries(rawMarkdownFiles)
  .map(([filePath, rawContent]) => {
    const fileName = filePath.split('/').pop() ?? 'post.md';
    const fallbackSlug = fileName.replace(/\.md$/, '');
    const parsed = parseMarkdownDocument(rawContent, fallbackSlug);
    return {
      ...parsed,
      fileName,
    };
  })
  .sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date));

export const POST_CATEGORIES: string[] = [
  'Tất cả',
  ...Array.from(new Set(ALL_POSTS.map((p) => p.frontmatter.category))),
];
