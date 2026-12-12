import {Check} from 'lucide-react';

interface PricingTier {
  id: string;
  name: string;
  audience: string;
  price: string;
  unit: string;
  recommended?: boolean;
  features: string[];
  ctaLabel: string;
  planNotice: string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'mien-phi',
    name: 'Gói Miễn Phí',
    audience: 'Dành cho cá nhân trải nghiệm lập gia phả cơ bản ngay trên máy tính',
    price: '0đ',
    unit: 'Miễn phí hoàn toàn · Không cần đăng ký thẻ',
    features: [
      'Quản lý 1 dòng họ, tối đa 100 thành viên',
      'Vẽ cây gia phả trực quan, tự động căn chỉnh nhánh',
      'Xuất báo cáo in ấn',
      'Lưu trữ cục bộ 100% trên máy đảm bảo tính riêng tư bảo mật',
      'Xuất ảnh cây gia phả gửi người thân',
    ],
    ctaLabel: 'Tải bản Miễn phí',
    planNotice: 'Gói Miễn Phí (0đ · 1 dòng họ, tối đa 100 thành viên)',
  },
  {
    id: 'theo-nam',
    name: 'Gói Thuê Theo Năm',
    audience: 'Phù hợp cho dòng họ cần lập cây không giới hạn và đóng sách gia phả',
    price: '49.000đ',
    unit: '49.000đ / năm · Gia hạn linh hoạt',
    features: [
      'Đầy đủ chức năng vẽ cây & xuất báo cáo như gói Miễn phí',
      'Không giới hạn số dòng họ và số thành viên',
      'Thêm chức năng xuất sách gia phả dòng họ',
      'Xuất ảnh cây gia phả độ nét cao gửi người thân',
      'Lưu trữ cục bộ 100% trên máy đảm bảo tính riêng tư bảo mật',
    ],
    ctaLabel: 'Chọn gói Thuê theo năm',
    planNotice: 'Gói Thuê Theo Năm (49.000đ / năm)',
  },
  {
    id: 'vinh-vien',
    name: 'Gói Mua Vĩnh Viễn',
    audience: 'Trọn gói cho gia đình và dòng họ sử dụng lâu dài qua nhiều thế hệ',
    price: '199.000đ',
    unit: 'Mua một lần · Dùng cả đời không phát sinh phí',
    recommended: true,
    features: [
      'Bao gồm tất cả các chức năng hiện có (không giới hạn dòng họ và thành viên, xuất sách gia phả, báo cáo in ấn...)',
      'Tự động mở khóa các chức năng sắp phát hành sau này',
      'Trọn gói mua một lần dùng cả đời, không phát sinh phí duy trì',
      'Lưu trữ cục bộ 100% trên máy đảm bảo tính riêng tư bảo mật',
      'Xuất ảnh cây gia phả & tài liệu sắc nét gửi người thân',
    ],
    ctaLabel: 'Chọn gói Vĩnh viễn (199k)',
    planNotice: 'Gói Mua Vĩnh Viễn (199.000đ · Dùng cả đời)',
  },
];

interface PricingSectionProps {
  onSelectPlan: (planLabel: string) => void;
}

export function PricingSection({onSelectPlan}: PricingSectionProps) {
  return (
    <section
      id="bang-gia"
      className="border-b border-[#E4DFD3] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B93822]">
              Bảng giá minh bạch
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#1A1815] sm:text-4xl">
              Linh hoạt dùng thử miễn phí, thuê theo năm hoặc mua trọn đời
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#57534E]">
            3 gói rõ ràng phù hợp từ nhu cầu lập phả gia đình nhỏ đến quản lý dòng họ lớn và xuất sách gia phả truyền đời.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-xl border p-6 sm:p-8 ${
                tier.recommended
                  ? 'border-[#17594A] bg-[#FAF8F3]'
                  : 'border-[#E4DFD3] bg-white'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl font-semibold text-[#1A1815]">
                    {tier.name}
                  </h3>
                  {tier.recommended && (
                    <span className="text-xs font-semibold text-[#17594A] whitespace-nowrap">
                      Khuyên dùng
                    </span>
                  )}
                </div>

                <p className="mt-2 min-h-[40px] text-sm leading-relaxed text-[#57534E]">
                  {tier.audience}
                </p>

                <div className="mt-6 border-y border-[#E4DFD3] py-5">
                  <p className="font-mono text-3xl font-semibold tracking-tight text-[#1A1815] tabular-nums">
                    {tier.price}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#57534E]">
                    {tier.unit}
                  </p>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-[#3E3932]">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#17594A]"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onSelectPlan(tier.planNotice)}
                  className={`min-h-[46px] w-full rounded-lg px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    tier.recommended
                      ? 'bg-[#B93822] text-white hover:bg-[#9C2C19] focus-visible:outline-[#B93822]'
                      : 'border border-[#E4DFD3] bg-[#F2EFE7]/60 text-[#1A1815] hover:border-[#1A1815]/30 hover:bg-[#F2EFE7] focus-visible:outline-[#17594A]'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[#57534E]">
          Mọi gói đều lưu trữ dữ liệu cục bộ 100% trên máy tính của bạn. Gói Mua Vĩnh Viễn 199.000đ chỉ thanh toán một lần, dùng trọn đời và được hưởng trọn các tính năng phát hành mới.
        </p>
      </div>
    </section>
  );
}
