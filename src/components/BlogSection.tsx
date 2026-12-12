import {useMemo, useState} from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
  Search,
  X,
} from 'lucide-react';
import {ALL_POSTS, POST_CATEGORIES, type BlogPost} from '../data/posts';
import {searchMarkdownKnowledge, type SearchResultItem} from '../lib/search';
import {ResilientImage} from './ResilientImage';

const POSTS_PER_PAGE = 3;

interface BlogSectionProps {
  onOpenPost: (post: BlogPost, highlightQuery?: string) => void;
  onSelectGuideFromSearch: (guideId: string) => void;
}

function formatViDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function BlogSection({
  onOpenPost,
  onSelectGuideFromSearch,
}: BlogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const trimmedQuery = searchQuery.trim();

  const searchResults: SearchResultItem[] = useMemo(() => {
    if (!trimmedQuery) return [];
    return searchMarkdownKnowledge(trimmedQuery);
  }, [trimmedQuery]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'Tất cả') return ALL_POSTS;
    return ALL_POSTS.filter(
      (post) => post.frontmatter.category === selectedCategory,
    );
  }, [selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE,
  );

  const leadPost = safePage === 1 ? paginatedPosts[0] : undefined;
  const gridPosts = safePage === 1 ? paginatedPosts.slice(1) : paginatedPosts;

  const handlePageChange = (nextPage: number) => {
    setCurrentPage(nextPage);
    const section = document.getElementById('bai-viet');
    section?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <section
      id="bai-viet"
      className="border-b border-[#E4DFD3] bg-[#FAF8F3] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Minimalist Search Input */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#17594A]">
              Bài viết về gia phả
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#1A1815] sm:text-4xl">
              Kinh nghiệm lập gia phả & bảo tồn tư liệu dòng họ
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
              Cách lập gia phả dòng họ, tính ngày giỗ âm lịch, xưng hô trong họ, số hóa tư liệu và in phả đồ treo nhà thờ họ.
            </p>
          </div>

          {/* Internal Markdown Search Bar */}
          <div className="w-full lg:w-[400px]">
            <label htmlFor="markdown-blog-search" className="sr-only">
              Tìm kiếm trong các bài viết và hướng dẫn
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#78716C]"
                aria-hidden="true"
              />
              <input
                id="markdown-blog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm trong bài viết (vd: âm lịch, in A0, mã hóa)..."
                className="min-h-[46px] w-full rounded-lg border border-[#E4DFD3] bg-white pr-10 pl-10 text-sm text-[#1A1815] placeholder:text-[#78716C] focus:border-[#B93822] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Xóa từ khóa tìm kiếm"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 flex h-8 w-8 items-center justify-center rounded-md text-[#57534E] hover:bg-[#F2EFE7] hover:text-[#1A1815]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Lọc bài viết theo chủ đề"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#E4DFD3] pb-4"
        >
          {POST_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentPage(1);
                  if (trimmedQuery) setSearchQuery('');
                }}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive && !trimmedQuery
                    ? 'bg-[#1A1815] text-white'
                    : 'border border-[#E4DFD3] bg-white text-[#57534E] hover:border-[#1A1815]/30 hover:text-[#1A1815]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Search Results View OR Editorial 3-Tier Blog Grid */}
        {trimmedQuery ? (
          <div className="mt-8">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-[#57534E]">
                Tìm thấy{' '}
                <strong className="font-semibold text-[#1A1815] tabular-nums">
                  {searchResults.length}
                </strong>{' '}
                kết quả phù hợp với “{trimmedQuery}”
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold text-[#B93822] hover:text-[#9C2C19]"
              >
                Quay lại tất cả bài viết
              </button>
            </div>

            {searchResults.length === 0 ? (
              <div className="mt-6 rounded-xl border border-[#E4DFD3] bg-white p-8 text-center">
                <p className="font-display text-lg font-medium text-[#1A1815]">
                  Không tìm thấy nội dung trùng khớp
                </p>
                <p className="mt-2 text-sm text-[#57534E]">
                  Thử tìm bằng từ khóa ngắn hơn như “gia phả”, “âm lịch”, “sao lưu” hoặc “Hán Nôm”.
                </p>
              </div>
            ) : (
              <div className="mt-5 divide-y divide-[#E4DFD3] rounded-xl border border-[#E4DFD3] bg-white">
                {searchResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.post) {
                        onOpenPost(item.post, trimmedQuery);
                      } else if (item.guide) {
                        onSelectGuideFromSearch(item.guide.id);
                      }
                    }}
                    className="flex w-full flex-col gap-2 px-5 py-5 text-left transition-colors hover:bg-[#FAF8F3] sm:px-6"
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

                    <h3 className="font-display text-lg font-semibold text-[#1A1815]">
                      {item.title}
                    </h3>

                    {item.snippet && (
                      <p className="text-sm leading-relaxed text-[#57534E]">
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
        ) : (
          <div className="mt-10 space-y-10">
            {/* Lead Story */}
            {leadPost && (
              <article className="overflow-hidden rounded-xl border border-[#E4DFD3] bg-white">
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <ResilientImage
                      src={
                        leadPost.frontmatter.coverImage ??
                        '/src/assets/images/blog_heritage_archive_1796279883862.jpg'
                      }
                      alt={leadPost.frontmatter.title}
                      aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                      fallbackTitle={leadPost.frontmatter.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                        <span className="font-semibold text-[#B93822]">
                          {leadPost.frontmatter.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {formatViDate(leadPost.frontmatter.date)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{leadPost.frontmatter.readTime}</span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-[#1A1815] sm:text-3xl">
                        {leadPost.frontmatter.title}
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                        {leadPost.frontmatter.summary}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-[#E4DFD3] pt-5">
                      <span className="text-xs text-[#57534E]">
                        {leadPost.frontmatter.author}
                      </span>
                      <a
                        href={`/bai-viet/${leadPost.frontmatter.slug}/`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenPost(leadPost);
                        }}
                        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#B93822] transition-colors hover:text-[#9C2C19]"
                      >
                        Đọc toàn văn
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* Secondary Markdown Articles Grid */}
            {gridPosts.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {gridPosts.map((post) => (
                  <article
                    key={post.frontmatter.slug}
                    className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#E4DFD3] bg-white transition-colors hover:border-[#B93822]/40"
                  >
                    <div>
                      {post.frontmatter.coverImage && (
                        <div className="border-b border-[#E4DFD3]">
                          <ResilientImage
                            src={post.frontmatter.coverImage}
                            alt={post.frontmatter.title}
                            aspectClass="aspect-[16/9]"
                            fallbackTitle={post.frontmatter.title}
                            className="aspect-[16/9] w-full object-cover"
                          />
                        </div>
                      )}

                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                          <span className="font-semibold text-[#17594A]">
                            {post.frontmatter.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {formatViDate(post.frontmatter.date)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{post.frontmatter.readTime}</span>
                        </div>

                        <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[#1A1815]">
                          {post.frontmatter.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                          {post.frontmatter.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#E4DFD3]/80 px-6 py-4">
                      <span className="text-xs text-[#57534E]">
                        {post.frontmatter.author}
                      </span>
                      <a
                        href={`/bai-viet/${post.frontmatter.slug}/`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenPost(post);
                        }}
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#B93822] transition-colors hover:text-[#9C2C19]"
                      >
                        Đọc bài viết
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Pagination Bar */}
            {totalPages > 1 && (
              <nav
                aria-label="Phân trang bài viết"
                className="flex flex-col items-center justify-between gap-4 border-t border-[#E4DFD3] pt-6 sm:flex-row"
              >
                <p className="text-xs text-[#57534E] tabular-nums">
                  Hiển thị{' '}
                  <strong className="font-semibold text-[#1A1815]">
                    {startIndex + 1}–{Math.min(startIndex + POSTS_PER_PAGE, filteredPosts.length)}
                  </strong>{' '}
                  trong tổng số{' '}
                  <strong className="font-semibold text-[#1A1815]">
                    {filteredPosts.length}
                  </strong>{' '}
                  bài viết
                </p>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => handlePageChange(safePage - 1)}
                    aria-label="Trang trước"
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#E4DFD3] bg-white px-3 py-2 text-xs font-semibold text-[#1A1815] transition-colors hover:bg-[#F2EFE7] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Trước
                  </button>

                  {Array.from({length: totalPages}, (_, idx) => idx + 1).map(
                    (pageNum) => {
                      const isCurrent = pageNum === safePage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          aria-current={isCurrent ? 'page' : undefined}
                          onClick={() => handlePageChange(pageNum)}
                          className={`min-h-[40px] min-w-[40px] rounded-lg border px-3 py-2 font-mono text-xs font-semibold tabular-nums transition-colors ${
                            isCurrent
                              ? 'border-[#1A1815] bg-[#1A1815] text-white'
                              : 'border-[#E4DFD3] bg-white text-[#57534E] hover:border-[#1A1815]/30 hover:text-[#1A1815]'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    },
                  )}

                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => handlePageChange(safePage + 1)}
                    aria-label="Trang sau"
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#E4DFD3] bg-white px-3 py-2 text-xs font-semibold text-[#1A1815] transition-colors hover:bg-[#F2EFE7] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Sau
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </nav>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
