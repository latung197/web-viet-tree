import {useCallback, useEffect, useState} from 'react';
import {
  ArrowDownToLine,
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  X,
} from 'lucide-react';
import bambooScrollImg from '../assets/images/tpl_bamboo_scroll_1796355889834.jpg';
import lotusImperialImg from '../assets/images/tpl_lotus_imperial_1796355890834.jpg';
import simpleIvoryImg from '../assets/images/tpl_simple_ivory_1796355890860.jpg';
import simplePorcelainImg from '../assets/images/tpl_simple_porcelain_1796355891833.jpg';
import simpleJadeImg from '../assets/images/tpl_simple_jade_1796355892383.jpg';
import {ResilientImage} from './ResilientImage';

type TemplateCategory = 'all' | 'ornate' | 'simple';

interface ChartTemplate {
  id: string;
  category: Exclude<TemplateCategory, 'all'>;
  categoryLabel: string;
  name: string;
  subtitle: string;
  recommendedSize: string;
  usageNote: string;
  imageSrc: string;
  imageAlt: string;
  downloadName: string;
}

const CHART_TEMPLATES: ChartTemplate[] = [
  {
    id: 'song-long-trong-dong',
    category: 'ornate',
    categoryLabel: 'Cổ điển · Rồng, Tre & Câu đối',
    name: 'Song Long Trống Đồng · Tre & Câu Đối',
    subtitle:
      'Song long chầu cuốn thư đỏ, mái đình cổ, cành tre hai góc, đôi liễn câu đối và nền trống đồng Đông Sơn.',
    recommendedSize: 'Khổ A0 / In lụa treo nhà thờ họ',
    usageNote:
      'Phù hợp treo chính điện nhà thờ họ hoặc gian thờ gia tiên dịp giỗ tổ, lễ Tết.',
    imageSrc:
      '/assets/aistudio/Bi_u____gia_ph____ng_S_n_trang_tr__Vi_t_Nam_d85976ba.png',
    imageAlt:
      'Mẫu gia phả Song Long Trống Đồng trang trí rồng vàng, mái đình, khóm tre và câu đối đỏ hai bên',
    downloadName: 'VietTree-Mau-Song-Long-Trong-Dong.png',
  },
  {
    id: 'truc-lam-cau-doi',
    category: 'ornate',
    categoryLabel: 'Cổ điển · Tre trúc & Câu đối',
    name: 'Trúc Lâm Khung Gỗ · Câu Đối Son',
    subtitle:
      'Khung gỗ cổ trang trọng, hai khóm tre xanh ôm dọc viền tranh cùng đôi câu đối đỏ truyền thống.',
    recommendedSize: 'Khổ A1 / A0 đóng khung gỗ',
    usageNote:
      'Dáng tre thanh tao, cân đối giữa nét truyền thống và sự thoáng mắt khi tra cứu các thế hệ.',
    imageSrc: bambooScrollImg,
    imageAlt:
      'Mẫu tranh gia phả Trúc Lâm vẽ khóm tre xanh hai bên kèm đôi câu đối đỏ và khung gỗ cổ',
    downloadName: 'VietTree-Mau-Truc-Lam-Cau-Doi.jpg',
  },
  {
    id: 'sen-hong-hoang-gia',
    category: 'ornate',
    categoryLabel: 'Cổ điển · Hoa văn & Câu đối',
    name: 'Sen Hồng Gấm Vàng · Hoa Văn Cổ & Câu Đối',
    subtitle:
      'Viền gấm đỏ thếp vàng, hoa sen bốn góc, mây lành và đôi liễn đỏ hai bên nổi bật nhiều thế hệ.',
    recommendedSize: 'Khổ A0 / In bạt hiflex, canvas',
    usageNote:
      'Màu sắc trang nghiêm, phân nhánh rõ ràng từ đời Thủy tổ xuống đến con cháu nhiều đời.',
    imageSrc: lotusImperialImg,
    imageAlt:
      'Mẫu tranh gia phả Sen Hồng Gấm Vàng với viền họa tiết rồng vàng, hoa sen và câu đối đỏ',
    downloadName: 'VietTree-Mau-Sen-Hong-Cau-Doi.jpg',
  },
  {
    id: 'toi-gian-giay-nga',
    category: 'simple',
    categoryLabel: 'Đơn giản · Không rồng phượng',
    name: 'Giấy Ngà Nét Mảnh · Phong Cách Tối Giản',
    subtitle:
      'Nền giấy mỹ thuật màu ngà, viền mảnh thanh lịch, bỏ hoàn toàn rồng phượng để tập trung vào cây họ tộc.',
    recommendedSize: 'Khổ A3 / A2 treo phòng khách hiện đại',
    usageNote:
      'Gọn nhẹ, hài hòa với nội thất chung cư hoặc nhà phố hiện đại, dễ in ấn và đóng khung.',
    imageSrc: simpleIvoryImg,
    imageAlt:
      'Mẫu sơ đồ gia phả đơn giản nền giấy ngà nét mảnh không rồng phượng hoa văn cầu kỳ',
    downloadName: 'VietTree-Mau-Don-Gian-Giay-Nga.jpg',
  },
  {
    id: 'trang-su-sach-pha',
    category: 'simple',
    categoryLabel: 'Đơn giản · Không rồng phượng',
    name: 'Trắng Sứ Viền Đôi · Sách Phả & Chân Dung',
    subtitle:
      'Nền trắng sứ sạch sẽ kèm ô ảnh chân dung nhỏ từng thành viên, tối đa độ rõ nét cho nhiều thế hệ.',
    recommendedSize: 'Khổ A4 / A3 in sách phả nhiều trang',
    usageNote:
      'Tiết kiệm mực in, tương phản cao giúp người lớn tuổi dễ đọc họ tên và nhận diện chân dung.',
    imageSrc: simplePorcelainImg,
    imageAlt:
      'Mẫu gia phả đơn giản nền trắng sứ viền đôi có ô ảnh chân dung từng thành viên',
    downloadName: 'VietTree-Mau-Trang-Su-Sach-Pha.jpg',
  },
  {
    id: 'hien-dai-xanh-ngoc',
    category: 'simple',
    categoryLabel: 'Đơn giản · Không rồng phượng',
    name: 'Hiện Đại Xanh Ngọc · Bố Cục Sáng Thoáng',
    subtitle:
      'Thanh tiêu đề xanh ngọc tinh gọn, khung thẻ sạch sẽ không họa tiết trang trí rườm rà.',
    recommendedSize: 'Khổ A2 / A1 hoặc xuất PDF xem trên máy',
    usageNote:
      'Phù hợp gửi file PDF qua Zalo cho con cháu xem trên điện thoại, máy tính bảng hoặc in văn phòng.',
    imageSrc: simpleJadeImg,
    imageAlt:
      'Mẫu cây gia phả hiện đại tông xanh ngọc tối giản không rồng phượng dễ đọc',
    downloadName: 'VietTree-Mau-Hien-Dai-Xanh-Ngoc.jpg',
  },
];

export function TemplateGallerySection() {
  const [activeFilter, setActiveFilter] = useState<TemplateCategory>('all');
  const [zoomedId, setZoomedId] = useState<string | null>(null);

  const visibleTemplates =
    activeFilter === 'all'
      ? CHART_TEMPLATES
      : CHART_TEMPLATES.filter((item) => item.category === activeFilter);

  const zoomedIndex = zoomedId
    ? CHART_TEMPLATES.findIndex((item) => item.id === zoomedId)
    : -1;
  const zoomedTemplate =
    zoomedIndex >= 0 ? CHART_TEMPLATES[zoomedIndex] : null;

  const handlePrevZoom = useCallback(() => {
    if (zoomedIndex < 0) return;
    const prevIdx =
      (zoomedIndex - 1 + CHART_TEMPLATES.length) % CHART_TEMPLATES.length;
    setZoomedId(CHART_TEMPLATES[prevIdx].id);
  }, [zoomedIndex]);

  const handleNextZoom = useCallback(() => {
    if (zoomedIndex < 0) return;
    const nextIdx = (zoomedIndex + 1) % CHART_TEMPLATES.length;
    setZoomedId(CHART_TEMPLATES[nextIdx].id);
  }, [zoomedIndex]);

  useEffect(() => {
    if (!zoomedTemplate) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedId(null);
      if (e.key === 'ArrowLeft') handlePrevZoom();
      if (e.key === 'ArrowRight') handleNextZoom();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [zoomedTemplate, handlePrevZoom, handleNextZoom]);

  return (
    <section
      id="mau-pha-do"
      className="border-b border-[#E4DFD3] bg-[#F2EFE7]/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B93822]">
              Thư viện mẫu tranh & phả đồ
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#1A1815] sm:text-4xl">
              Từ cổ điển rồng tre câu đối đến hiện đại tối giản
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
              Chọn mẫu truyền thống trang trọng để treo nhà thờ họ hoặc mẫu tinh gọn không rồng phượng để đóng sách, treo phòng khách gia đình.
            </p>
          </div>

          {/* Interactive Style Filter */}
          <div
            role="tablist"
            aria-label="Lọc phong cách mẫu phả đồ"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E4DFD3] bg-white p-1.5"
          >
            {[
              {id: 'all' as const, label: 'Tất cả (6)'},
              {id: 'ornate' as const, label: 'Rồng, Tre & Câu đối (3)'},
              {id: 'simple' as const, label: 'Đơn giản (3)'},
            ].map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#1A1815] text-white'
                      : 'text-[#57534E] hover:bg-[#FAF8F3] hover:text-[#1A1815]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Templates Image Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleTemplates.map((tpl) => (
            <article
              key={tpl.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#E4DFD3] bg-white transition-colors hover:border-[#B93822]/45"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setZoomedId(tpl.id)}
                  aria-label={`Phóng to xem mẫu ${tpl.name}`}
                  className="relative block w-full overflow-hidden border-b border-[#E4DFD3] bg-[#FAF8F3] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B93822]"
                >
                  <ResilientImage
                    src={tpl.imageSrc}
                    alt={tpl.imageAlt}
                    aspectClass="aspect-[16/9]"
                    fallbackTitle={tpl.name}
                    className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />

                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-[#E4DFD3] bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1A1815] shadow-xs">
                    <Maximize2 className="h-3 w-3 text-[#B93822]" aria-hidden="true" />
                    Xem rõ
                  </span>
                </button>

                <div className="p-5 sm:p-6">
                  <p
                    className={`text-xs font-semibold ${
                      tpl.category === 'ornate'
                        ? 'text-[#B93822]'
                        : 'text-[#17594A]'
                    }`}
                  >
                    {tpl.categoryLabel}
                  </p>

                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#1A1815]">
                    {tpl.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {tpl.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[#E4DFD3]/80 px-5 py-3.5 text-xs text-[#57534E] sm:px-6">
                <span className="truncate">{tpl.recommendedSize}</span>
                <a
                  href={tpl.imageSrc}
                  download={tpl.downloadName}
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#1A1815] transition-colors hover:text-[#B93822] whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Tải ảnh
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for full-size template preview */}
      {zoomedTemplate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Xem mẫu ${zoomedTemplate.name}`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1A1815]/80 p-4 backdrop-blur-xs sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomedId(null);
          }}
        >
          <div className="w-full max-w-5xl overflow-hidden rounded-xl border border-[#E4DFD3] bg-[#FAF8F3] shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-[#E4DFD3] bg-white px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#17594A]">
                  {zoomedTemplate.categoryLabel}
                </p>
                <h3 className="truncate font-display text-base font-semibold text-[#1A1815] sm:text-lg">
                  {zoomedTemplate.name}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Đóng xem mẫu phả đồ"
                onClick={() => setZoomedId(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E4DFD3] bg-[#FAF8F3] text-[#1A1815] hover:bg-[#F2EFE7]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#F2EFE7] p-3 sm:p-5">
              <ResilientImage
                src={zoomedTemplate.imageSrc}
                alt={zoomedTemplate.imageAlt}
                aspectClass="aspect-[16/9]"
                fallbackTitle={zoomedTemplate.name}
                className="mx-auto max-h-[65vh] w-full rounded bg-white object-contain"
              />

              <button
                type="button"
                onClick={handlePrevZoom}
                aria-label="Mẫu trước"
                className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4DFD3] bg-white/95 text-[#1A1815] shadow-md transition-colors hover:border-[#B93822] hover:text-[#B93822] sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNextZoom}
                aria-label="Mẫu tiếp theo"
                className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4DFD3] bg-white/95 text-[#1A1815] shadow-md transition-colors hover:border-[#B93822] hover:text-[#B93822] sm:right-5"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-[#E4DFD3] bg-white px-4 py-4 sm:flex-row sm:items-center sm:px-6">
              <div className="text-xs text-[#57534E]">
                <p className="font-medium text-[#1A1815]">
                  {zoomedTemplate.recommendedSize}
                </p>
                <p className="mt-0.5">{zoomedTemplate.usageNote}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={zoomedTemplate.imageSrc}
                  download={zoomedTemplate.downloadName}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[#E4DFD3] bg-[#FAF8F3] px-4 py-2 text-xs font-semibold text-[#1A1815] whitespace-nowrap transition-colors hover:border-[#B93822] hover:text-[#B93822]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Tải ảnh mẫu
                </a>
                <a
                  href="#tai-ve"
                  onClick={() => setZoomedId(null)}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#B93822] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#9C2C19]"
                >
                  <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                  Tải VietTree dùng mẫu này
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
