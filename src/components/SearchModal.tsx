import {useEffect, useMemo, useRef, useState} from 'react';
import {BookOpen, FileText, Search, X} from 'lucide-react';
import type {BlogPost} from '../data/posts';
import {searchMarkdownKnowledge} from '../lib/search';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPost: (post: BlogPost, query: string) => void;
  onSelectGuide: (guideId: string) => void;
}

const SUGGESTED_TERMS = ['Âm lịch', 'in A0', 'AES-256', 'Hán Nôm', 'Excel'];

export function SearchModal({
  isOpen,
  onClose,
  onSelectPost,
  onSelectGuide,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchMarkdownKnowledge(query);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm nội bộ VietTree"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1A1815]/55 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-xl border border-[#E4DFD3] bg-[#FAF8F3] shadow-2xl">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[#E4DFD3] bg-white px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-[#B93822]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm trong bài viết Markdown và hướng dẫn sử dụng..."
            className="w-full bg-transparent py-1.5 text-sm text-[#1A1815] placeholder:text-[#78716C] focus:outline-none sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded px-2 py-1 text-xs font-medium text-[#57534E] hover:bg-[#F2EFE7]"
            >
              Xóa
            </button>
          )}
          <button
            type="button"
            aria-label="Đóng tìm kiếm"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E4DFD3] text-[#57534E] hover:text-[#1A1815]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
          {!query.trim() ? (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                Từ khóa tra cứu phổ biến
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUGGESTED_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="min-h-[38px] rounded-lg border border-[#E4DFD3] bg-white px-3 py-1.5 text-xs font-medium text-[#1A1815] transition-colors hover:border-[#B93822]"
                  >
                    {term}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-xs text-[#78716C]">
                Hỗ trợ gõ tiếng Việt có dấu hoặc không dấu (ví dụ: “gia pha” hoặc “gia phả”).
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="py-8 text-center">
              <p className="font-display text-lg font-medium text-[#1A1815]">
                Không tìm thấy kết quả cho “{query}”
              </p>
              <p className="mt-1.5 text-sm text-[#57534E]">
                Hãy thử một từ khóa khác như “lịch giỗ”, “sao lưu” hoặc “thủy tổ”.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E4DFD3] rounded-lg border border-[#E4DFD3] bg-white">
              {results.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    if (item.post) {
                      onSelectPost(item.post, query.trim());
                    } else if (item.guide) {
                      onSelectGuide(item.guide.id);
                    }
                  }}
                  className="flex w-full flex-col gap-1.5 px-4 py-3.5 text-left transition-colors hover:bg-[#FAF8F3]"
                >
                  <div className="flex items-center gap-2 text-xs text-[#57534E]">
                    {item.type === 'post' ? (
                      <FileText
                        className="h-3.5 w-3.5 text-[#B93822]"
                        aria-hidden="true"
                      />
                    ) : (
                      <BookOpen
                        className="h-3.5 w-3.5 text-[#17594A]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.category}</span>
                  </div>
                  <p className="font-display text-base font-semibold text-[#1A1815]">
                    {item.title}
                  </p>
                  {item.snippet && (
                    <p className="text-xs leading-relaxed text-[#57534E]">
                      {item.snippet.before}
                      <mark className="rounded-sm bg-[#B93822]/15 px-0.5 font-semibold text-[#9C2C19]">
                        {item.snippet.match}
                      </mark>
                      {item.snippet.after}
                    </p>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
