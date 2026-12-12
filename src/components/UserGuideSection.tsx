import {useMemo, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Keyboard,
  PlayCircle,
  Search,
} from 'lucide-react';
import {GUIDE_STEPS} from '../data/guides';
import {SafeMarkdownRenderer} from '../lib/markdown';
import {normalizeVietnamese} from '../lib/search';
import {ResilientImage} from './ResilientImage';

interface UserGuideSectionProps {
  activeGuideId: string;
  onSelectGuide: (id: string) => void;
  onOpenPostBySlug: (slug: string) => void;
}

export function UserGuideSection({
  activeGuideId,
  onSelectGuide,
  onOpenPostBySlug,
}: UserGuideSectionProps) {
  const [copiedShortcut, setCopiedShortcut] = useState<string | null>(null);
  const [chapterFilter, setChapterFilter] = useState<string>('');

  const currentIndex = Math.max(
    0,
    GUIDE_STEPS.findIndex((g) => g.id === activeGuideId),
  );
  const currentGuide = GUIDE_STEPS[currentIndex] ?? GUIDE_STEPS[0];

  const filteredChapters = useMemo(() => {
    const q = normalizeVietnamese(chapterFilter);
    if (!q) return GUIDE_STEPS;
    return GUIDE_STEPS.filter(
      (step) =>
        normalizeVietnamese(step.title).includes(q) ||
        normalizeVietnamese(step.shortTitle).includes(q) ||
        normalizeVietnamese(step.plainText).includes(q),
    );
  }, [chapterFilter]);

  const handleCopyShortcut = (keys: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(keys).catch(() => {});
    }
    setCopiedShortcut(keys);
    window.setTimeout(() => setCopiedShortcut(null), 1500);
  };

  if (!currentGuide) return null;

  const prevGuide = currentIndex > 0 ? GUIDE_STEPS[currentIndex - 1] : null;
  const nextGuide =
    currentIndex < GUIDE_STEPS.length - 1
      ? GUIDE_STEPS[currentIndex + 1]
      : null;

  return (
    <section
      id="huong-dan"
      className="border-b border-[#E4DFD3] bg-[#FAF8F3] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#17594A]">
              Hướng dẫn sử dụng chi tiết
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#1A1815] sm:text-4xl">
              Tài liệu thực hành từng bước cho người mới bắt đầu
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#57534E]">
            Từng bước cài đặt, tạo dòng họ, thêm thành viên, tính ngày giỗ, in phả đồ và sao lưu, kèm video minh họa.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left column: Scalable Chapter List + Workspace Preview */}
          <div className="space-y-6 lg:col-span-5">
            {GUIDE_STEPS.length > 5 && (
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#78716C]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={chapterFilter}
                  onChange={(e) => setChapterFilter(e.target.value)}
                  placeholder="Lọc nhanh chương hướng dẫn..."
                  aria-label="Lọc nhanh chương hướng dẫn"
                  className="min-h-[42px] w-full rounded-lg border border-[#E4DFD3] bg-white pr-3 pl-10 text-sm text-[#1A1815] placeholder:text-[#78716C] focus:border-[#B93822] focus:outline-none"
                />
              </div>
            )}

            <div
              role="tablist"
              aria-label="Danh sách các chương hướng dẫn VietTree"
              className="flex max-h-[420px] flex-col gap-2 overflow-y-auto pr-0.5"
            >
              {filteredChapters.length === 0 ? (
                <p className="rounded-xl border border-[#E4DFD3] bg-white p-4 text-center text-xs text-[#57534E]">
                  Không tìm thấy chương hướng dẫn phù hợp.
                </p>
              ) : (
                filteredChapters.map((step) => {
                  const isActive = step.id === currentGuide.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectGuide(step.id)}
                      className={`flex min-h-[54px] w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#B93822] ${
                        isActive
                          ? 'border-[#B93822] bg-white text-[#1A1815]'
                          : 'border-[#E4DFD3] bg-[#F2EFE7]/60 text-[#57534E] hover:bg-white hover:text-[#1A1815]'
                      }`}
                    >
                      <span className="text-sm font-medium sm:text-[15px]">
                        {step.shortTitle}
                      </span>
                      <span
                        className={`shrink-0 text-xs tabular-nums ${
                          isActive
                            ? 'font-semibold text-[#B93822]'
                            : 'text-[#78716C]'
                        }`}
                      >
                        {step.duration}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="overflow-hidden rounded-xl border border-[#E4DFD3] bg-white">
              {(() => {
                const previewMap: Record<
                  string,
                  {src: string; alt: string; caption: string}
                > = {
                  'tai-va-cai-dat': {
                    src: '/assets/hinh-anh/giao-dien-cay-gia-pha-viettree.png',
                    alt: 'Giao diện chính phần mềm VietTree sau khi tải và cài đặt trên máy tính Windows',
                    caption:
                      'Ảnh thực tế — Giao diện VietTree sẵn sàng sử dụng ngoại tuyến ngay sau khi cài đặt trên Windows.',
                  },
                  'khoi-tao-pha-he': {
                    src: '/assets/hinh-anh/tong-quan-dong-ho-viettree.png',
                    alt: 'Bảng tổng quan quản lý dòng họ, thống kê thế hệ và lịch ngày giỗ trên VietTree',
                    caption:
                      'Ảnh thực tế — Bảng tổng quan quản lý thành viên, thống kê chi phái và lịch giỗ chạp.',
                  },
                  'nhap-lieu-ket-noi': {
                    src: '/assets/hinh-anh/to-tien-nguoi-chon-viettree.png',
                    alt: 'Màn hình hiển thị tổ tiên người đã chọn và bảng thêm con, vợ, chồng nhanh trên VietTree',
                    caption:
                      'Ảnh thực tế — Hiển thị mạch tổ tiên người đã chọn kèm bảng thêm con, vợ/chồng nhanh.',
                  },
                  'am-duong-lich-gio': {
                    src: '/assets/hinh-anh/giao-dien-cay-gia-pha-viettree.png',
                    alt: 'Sơ đồ cây gia phả nhiều thế hệ trực quan trên phần mềm VietTree',
                    caption:
                      'Ảnh thực tế — Cây gia phả cổ điển dọc hiển thị ảnh đại diện và thông tin các đời.',
                  },
                  'xuat-ban-sao-luu': {
                    src: '/assets/hinh-anh/bao-cao-in-an-gia-pha-viettree.png',
                    alt: 'Mẫu báo cáo Cây gia phả dạng bảng và xuất in PDF, Excel, CSV trên VietTree',
                    caption:
                      'Ảnh thực tế — Mẫu Báo cáo và In ấn với bản xem trước trực tiếp (PDF, Excel, CSV).',
                  },
                };

                const activePreview = previewMap[currentGuide.id] ?? {
                  src: '/assets/hinh-anh/giao-dien-cay-gia-pha-viettree.png',
                  alt: 'Giao diện phần mềm VietTree',
                  caption: 'Ảnh thực tế từ phần mềm quản lý gia phả VietTree.',
                };

                return (
                  <>
                    <div className="relative bg-[#FAF8F3]">
                      <ResilientImage
                        src={activePreview.src}
                        alt={activePreview.alt}
                        aspectClass="aspect-[16/9]"
                        fallbackTitle="Giao diện Phần mềm VietTree"
                        className="aspect-[16/9] w-full object-contain bg-[#FAF8F3]"
                      />

                      <button
                        type="button"
                        onClick={() => {
                          const targetIdx =
                            (currentIndex - 1 + GUIDE_STEPS.length) %
                            GUIDE_STEPS.length;
                          onSelectGuide(GUIDE_STEPS[targetIdx].id);
                        }}
                        aria-label="Xem ảnh chương hướng dẫn trước"
                        className="absolute top-1/2 left-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4DFD3] bg-white/95 text-[#1A1815] shadow-sm transition-colors hover:border-[#B93822] hover:text-[#B93822]"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const targetIdx =
                            (currentIndex + 1) % GUIDE_STEPS.length;
                          onSelectGuide(GUIDE_STEPS[targetIdx].id);
                        }}
                        aria-label="Xem ảnh chương hướng dẫn tiếp theo"
                        className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4DFD3] bg-white/95 text-[#1A1815] shadow-sm transition-colors hover:border-[#B93822] hover:text-[#B93822]"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="border-t border-[#E4DFD3] px-4 py-3">
                      <p className="font-display text-xs italic text-[#57534E]">
                        {activePreview.caption}
                      </p>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>

          {/* Right column: Compact Markdown Guide Content */}
          <div
            role="tabpanel"
            className="flex flex-col justify-between rounded-xl border border-[#E4DFD3] bg-white p-5 sm:p-6 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4DFD3] pb-3 text-xs text-[#57534E]">
                <span className="font-semibold text-[#17594A] tabular-nums">
                  Chương {currentGuide.number} / {String(GUIDE_STEPS.length).padStart(2, '0')} · {currentGuide.duration}
                </span>

                {currentGuide.youtubeUrl && (
                  <a
                    href={currentGuide.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={currentGuide.youtubeTitle}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#B93822] transition-colors hover:text-[#9C2C19] whitespace-nowrap"
                  >
                    <PlayCircle className="h-4 w-4" aria-hidden="true" />
                    Video hướng dẫn (YouTube)
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>

              <h3 className="mt-3.5 font-display text-xl font-semibold text-[#1A1815] sm:text-2xl">
                {currentGuide.title}
              </h3>

              {/* Compact Markdown Guide Body */}
              <div className="mt-2 max-h-[380px] overflow-y-auto pr-1">
                <SafeMarkdownRenderer markdown={currentGuide.content} compact />
              </div>
            </div>

            {/* Compact Bottom Controls */}
            <div className="mt-4 space-y-3 border-t border-[#E4DFD3] pt-3.5">
              {currentGuide.shortcuts.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#57534E]">
                    <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
                    Phím tắt:
                  </span>
                  {currentGuide.shortcuts.map((sc) => (
                    <button
                      key={sc.keys}
                      type="button"
                      onClick={() => handleCopyShortcut(sc.keys)}
                      title={`Nhấn để sao chép phím tắt: ${sc.action}`}
                      className="inline-flex items-center gap-1.5 rounded border border-[#E4DFD3] bg-[#F2EFE7] px-2 py-0.5 text-[11px] text-[#1A1815] transition-colors hover:border-[#B93822]"
                    >
                      <kbd className="font-mono font-semibold text-[#9C2C19]">
                        {sc.keys}
                      </kbd>
                      <span className="text-[#57534E]">
                        {copiedShortcut === sc.keys ? 'Đã chép' : sc.action}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                {currentGuide.relatedPostSlug ? (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPostBySlug(currentGuide.relatedPostSlug!)
                    }
                    className="inline-flex items-center gap-1.5 font-semibold text-[#B93822] transition-colors hover:text-[#9C2C19] whitespace-nowrap"
                  >
                    Đọc bài chuyên sâu
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!prevGuide}
                    onClick={() => prevGuide && onSelectGuide(prevGuide.id)}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#E4DFD3] bg-[#FAF8F3] px-3 py-1 font-semibold text-[#1A1815] transition-colors hover:bg-[#F2EFE7] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Trước
                  </button>
                  <button
                    type="button"
                    disabled={!nextGuide}
                    onClick={() => nextGuide && onSelectGuide(nextGuide.id)}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#E4DFD3] bg-[#FAF8F3] px-3 py-1 font-semibold text-[#1A1815] transition-colors hover:bg-[#F2EFE7] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Tiếp
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
