import {useCallback, useEffect, useState} from 'react';
import {
  ArrowDownToLine,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Search,
  X,
} from 'lucide-react';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  onOpenSearch: () => void;
}

type ScreenId = 'tree' | 'ancestors' | 'report' | 'dashboard';

const SOFTWARE_SCREENS: {
  id: ScreenId;
  label: string;
  src: string;
  alt: string;
  caption: string;
}[] = [
  {
    id: 'tree',
    label: 'Cây gia phả',
    src: '/assets/hinh-anh/giao-dien-cay-gia-pha-viettree.png',
    alt: 'Giao diện cây gia phả nhiều thế hệ trên phần mềm VietTree',
    caption: 'Sơ đồ cây gia phả trực quan · Hiển thị ảnh đại diện, Dâu rể & Con cháu ngoại',
  },
  {
    id: 'ancestors',
    label: 'Tổ tiên người chọn',
    src: '/assets/hinh-anh/to-tien-nguoi-chon-viettree.png',
    alt: 'Màn hình hiển thị đường tổ tiên trực hệ của người đã chọn trên phần mềm VietTree',
    caption: 'Truy vết Tổ tiên của người đã chọn · Nổi bật mạch huyết thống từ Thủy tổ & bảng thao tác nhanh',
  },
  {
    id: 'report',
    label: 'Báo cáo & In ấn',
    src: '/assets/hinh-anh/bao-cao-in-an-gia-pha-viettree.png',
    alt: 'Mẫu báo cáo gia phả dạng bảng và xem trước bản in trên phần mềm VietTree',
    caption: 'Mẫu Báo cáo & In ấn · Hỗ trợ In ra giấy, Lưu PDF, Lưu Excel & CSV chuẩn Âm – Dương lịch',
  },
  {
    id: 'dashboard',
    label: 'Tổng quan',
    src: '/assets/hinh-anh/tong-quan-dong-ho-viettree.png',
    alt: 'Bảng tổng quan thống kê thế hệ, chi phái và lịch ngày giỗ trên phần mềm VietTree',
    caption: 'Bảng tổng quan thống kê số thế hệ, phân chi và nhắc ngày giỗ, sinh nhật sắp tới',
  },
];

const CAPABILITY_STRIP = [
  {
    value: '1200 – 2199',
    label: 'Lịch Âm – Dương Việt Nam, có can chi và tháng nhuận',
  },
  {
    value: '100% ngoại tuyến',
    label: 'Dữ liệu chỉ nằm trên máy, không gửi lên mạng',
  },
  {
    value: 'A4 – A0',
    label: 'Xuất PDF, ảnh PNG, in ghép nhiều trang treo nhà thờ họ',
  },
  {
    value: '23 mẫu',
    label: 'Mẫu cây và tranh gia phả có sẵn, tự thiết kế thêm',
  },
];

export function HeroSection({onOpenSearch}: HeroSectionProps) {
  const [activeScreenId, setActiveScreenId] = useState<ScreenId>('tree');
  const [zoomOpen, setZoomOpen] = useState(false);

  const activeIndex = Math.max(
    0,
    SOFTWARE_SCREENS.findIndex((s) => s.id === activeScreenId),
  );
  const activeScreen = SOFTWARE_SCREENS[activeIndex] ?? SOFTWARE_SCREENS[0];

  const handlePrevScreen = useCallback(() => {
    const prevIdx =
      (activeIndex - 1 + SOFTWARE_SCREENS.length) % SOFTWARE_SCREENS.length;
    setActiveScreenId(SOFTWARE_SCREENS[prevIdx].id);
  }, [activeIndex]);

  const handleNextScreen = useCallback(() => {
    const nextIdx = (activeIndex + 1) % SOFTWARE_SCREENS.length;
    setActiveScreenId(SOFTWARE_SCREENS[nextIdx].id);
  }, [activeIndex]);

  useEffect(() => {
    if (!zoomOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
      if (e.key === 'ArrowLeft') handlePrevScreen();
      if (e.key === 'ArrowRight') handleNextScreen();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [zoomOpen, handlePrevScreen, handleNextScreen]);

  return (
    <section
      id="top"
      className="border-b border-[#E4DFD3] bg-[#FAF8F3] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline + Concrete Value + Primary CTA */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#17594A]">
              Phần mềm Gia phả Việt Nam · Phiên bản v0.1.0
            </p>

            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.14] tracking-tight text-[#1A1815] sm:text-5xl lg:text-[3.15rem]">
              Gìn giữ cội nguồn dòng tộc bằng công nghệ bền vững
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#57534E] sm:text-[17px]">
              VietTree kết hợp nét trang trọng của phả ký cổ truyền với tốc độ xử lý hiện đại: vẽ cây đa thế hệ, tự động quy đổi ngày giỗ Âm lịch và lưu trữ hoàn toàn trên máy tính của gia đình bạn.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#tai-ve"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#B93822] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9C2C19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93822]"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                Tải VietTree miễn phí
              </a>

              <a
                href="#huong-dan"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#E4DFD3] bg-white px-5 py-3 text-sm font-semibold text-[#1A1815] transition-colors hover:border-[#1A1815]/30 hover:bg-[#F2EFE7]/70 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17594A]"
              >
                <BookOpen className="h-4 w-4 text-[#17594A]" aria-hidden="true" />
                Hướng dẫn sử dụng
              </a>
            </div>

            {/* Minimalist quick search trigger */}
            <div className="mt-8 border-t border-[#E4DFD3] pt-5">
              <button
                type="button"
                onClick={onOpenSearch}
                className="group flex w-full max-w-md items-center justify-between gap-3 rounded-lg border border-[#E4DFD3] bg-white px-4 py-2.5 text-left text-sm text-[#57534E] transition-colors hover:border-[#B93822]/40 focus-visible:outline-2 focus-visible:outline-[#B93822]"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Search
                    className="h-4 w-4 shrink-0 text-[#B93822]"
                    aria-hidden="true"
                  />
                  <span className="truncate">
                    Tìm nhanh hướng dẫn, bài viết, âm lịch...
                  </span>
                </span>
                <kbd className="hidden sm:inline-block shrink-0 rounded border border-[#E4DFD3] bg-[#F2EFE7] px-2 py-0.5 font-mono text-[11px] text-[#57534E]">
                  Ctrl K
                </kbd>
              </button>
            </div>
          </div>

          {/* Right Column: Real Software Screenshot Switcher */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-[#E4DFD3] bg-white shadow-sm">
              {/* Screen Switcher Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4DFD3] bg-[#F2EFE7]/70 px-3.5 py-2.5">
                <div
                  role="tablist"
                  aria-label="Xem ảnh chụp màn hình phần mềm VietTree"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#E4DFD3]/60 p-1"
                >
                  {SOFTWARE_SCREENS.map((screen) => {
                    const isActive = screen.id === activeScreen.id;
                    return (
                      <button
                        key={screen.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveScreenId(screen.id)}
                        className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-white text-[#1A1815] shadow-xs'
                            : 'text-[#57534E] hover:text-[#1A1815]'
                        }`}
                      >
                        {screen.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label="Phóng to ảnh giao diện phần mềm"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#E4DFD3] bg-white px-2.5 py-1 text-xs font-medium text-[#1A1815] transition-colors hover:border-[#B93822]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Phóng to</span>
                </button>
              </div>

              {/* Screenshot Container with Left/Right Arrow Controls */}
              <div className="relative bg-[#FAF8F3]">
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label={`Mở ảnh lớn: ${activeScreen.alt}`}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B93822]"
                >
                  <ResilientImage
                    src={activeScreen.src}
                    alt={activeScreen.alt}
                    loading="eager"
                    aspectClass="aspect-[16/9]"
                    fallbackTitle="Giao diện phần mềm VietTree"
                    className="aspect-[16/9] w-full object-contain bg-[#FAF8F3]"
                  />
                </button>

                <button
                  type="button"
                  onClick={handlePrevScreen}
                  aria-label="Ảnh giao diện trước"
                  className="absolute top-1/2 left-2.5 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4DFD3] bg-white/95 text-[#1A1815] shadow-sm transition-colors hover:border-[#B93822] hover:text-[#B93822] focus-visible:outline-2 focus-visible:outline-[#B93822]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleNextScreen}
                  aria-label="Ảnh giao diện tiếp theo"
                  className="absolute top-1/2 right-2.5 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4DFD3] bg-white/95 text-[#1A1815] shadow-sm transition-colors hover:border-[#B93822] hover:text-[#B93822] focus-visible:outline-2 focus-visible:outline-[#B93822]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[#E4DFD3] px-4 py-2.5">
                <p className="text-xs text-[#57534E]">{activeScreen.caption}</p>
                <span className="shrink-0 font-mono text-[11px] text-[#78716C] tabular-nums">
                  {activeIndex + 1}/{SOFTWARE_SCREENS.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof / capability strip */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#E4DFD3] pt-8 lg:mt-14 lg:grid-cols-4 lg:gap-8">
          {CAPABILITY_STRIP.map((item) => (
            <div key={item.value} className="space-y-1">
              <p className="font-mono text-lg font-medium tracking-tight text-[#1A1815] tabular-nums sm:text-xl">
                {item.value}
              </p>
              <p className="text-xs leading-relaxed text-[#57534E] sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for full-size software screenshot inspection */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeScreen.alt}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1A1815]/80 p-4 backdrop-blur-xs sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomOpen(false);
          }}
        >
          <div className="w-full max-w-6xl overflow-hidden rounded-xl border border-[#E4DFD3] bg-[#FAF8F3] shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-[#E4DFD3] px-4 py-3 sm:px-6">
              <p className="text-xs font-semibold text-[#1A1815] sm:text-sm">
                {activeScreen.caption}
              </p>
              <button
                type="button"
                aria-label="Đóng xem ảnh lớn"
                onClick={() => setZoomOpen(false)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E4DFD3] bg-white text-[#1A1815] hover:bg-[#F2EFE7]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative bg-white p-2 sm:p-4">
              <ResilientImage
                src={activeScreen.src}
                alt={activeScreen.alt}
                aspectClass="aspect-[16/9]"
                fallbackTitle={activeScreen.label}
                className="max-h-[80vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={handlePrevScreen}
                aria-label="Ảnh trước"
                className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4DFD3] bg-white/95 text-[#1A1815] shadow-md transition-colors hover:border-[#B93822] hover:text-[#B93822] sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNextScreen}
                aria-label="Ảnh tiếp theo"
                className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4DFD3] bg-white/95 text-[#1A1815] shadow-md transition-colors hover:border-[#B93822] hover:text-[#B93822] sm:right-5"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
