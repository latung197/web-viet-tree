import {useEffect, useRef} from 'react';
import {ArrowLeft, X} from 'lucide-react';
import type {BlogPost} from '../data/posts';
import {SafeMarkdownRenderer} from '../lib/markdown';
import {ResilientImage} from './ResilientImage';

interface MarkdownPostModalProps {
  post: BlogPost | null;
  highlightQuery?: string;
  onClose: () => void;
}

function formatViDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function MarkdownPostModal({
  post,
  highlightQuery,
  onClose,
}: MarkdownPostModalProps) {
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!post) return;

    const prevTitle = document.title;
    document.title = `${post.frontmatter.title} | VietTree`;

    // Reset reader scroll to top when switching posts
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.title = prevTitle;
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [post, onClose]);

  if (!post) return null;

  const handleTocClick = (headingId: string) => {
    const target = document.getElementById(headingId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="markdown-post-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1A1815]/60 p-0 backdrop-blur-xs sm:p-6 lg:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <article className="flex h-full max-h-screen w-full max-w-3xl flex-col overflow-hidden bg-[#FAF8F3] shadow-2xl sm:h-auto sm:max-h-[90vh] sm:rounded-xl sm:border sm:border-[#E4DFD3]">
        {/* Fixed non-overlapping reader header */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E4DFD3] bg-[#FAF8F3] px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#57534E] transition-colors hover:text-[#1A1815]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Quay lại Thư viện
          </button>

          <button
            type="button"
            aria-label="Đóng bài viết"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4DFD3] bg-white text-[#1A1815] transition-colors hover:bg-[#F2EFE7]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Dedicated scrollable article body */}
        <div
          ref={scrollBodyRef}
          className="flex-1 overflow-y-auto px-5 py-7 sm:px-10 sm:py-9"
        >
          {/* Unboxed metadata */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
            <span className="font-semibold text-[#B93822]">
              {post.frontmatter.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {formatViDate(post.frontmatter.date)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{post.frontmatter.author}</span>
            <span aria-hidden="true">·</span>
            <span>{post.frontmatter.readTime}</span>
          </div>

          <h1
            id="markdown-post-title"
            className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-[#1A1815] sm:text-4xl"
          >
            {post.frontmatter.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#57534E]">
            {post.frontmatter.summary}
          </p>

          {post.frontmatter.coverImage && (
            <div className="mt-7 overflow-hidden rounded-xl border border-[#E4DFD3]">
              <ResilientImage
                src={post.frontmatter.coverImage}
                alt={post.frontmatter.title}
                aspectClass="aspect-[16/9]"
                fallbackTitle={post.frontmatter.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          {/* Auto-generated Table of Contents from Markdown headings */}
          {post.headings.length > 0 && (
            <nav
              aria-label="Mục lục bài viết"
              className="mt-7 rounded-xl border border-[#E4DFD3] bg-white p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#17594A]">
                Mục lục nội dung
              </p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {post.headings.map((h) => (
                  <li key={h.id} className={h.level === 3 ? 'pl-4' : ''}>
                    <button
                      type="button"
                      onClick={() => handleTocClick(h.id)}
                      className="text-left text-[#44403C] transition-colors hover:text-[#B93822] hover:underline hover:underline-offset-4"
                    >
                      {h.text}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Security-Hardened AST Markdown Body */}
          <div className="mt-8 border-t border-[#E4DFD3] pt-6">
            <SafeMarkdownRenderer
              markdown={post.content}
              highlightQuery={highlightQuery}
            />
          </div>

          {/* Footer metadata */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4DFD3] pt-6 text-xs text-[#57534E]">
            <span>
              Tác giả:{' '}
              <strong className="font-medium text-[#1A1815]">
                {post.frontmatter.author}
              </strong>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-[#1A1815] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#332E28]"
            >
              Đóng bài đọc
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
