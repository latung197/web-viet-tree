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
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'khoi-dau',
    name: 'Khởi Đầu',
    audience: 'Cá nhân tìm hiểu & lập thử gia phả trên 1 máy tính',
    price: '0đ',
    unit: 'Miễn phí · Cài trên 1 máy',
    features: [
      'Lưu tối đa 100 thành viên trong 1 tệp gia phả',
      'Vẽ cây gia phả đứng & ngang trực quan',
      'Quy đổi Âm – Dương lịch từ 1900 đến 2050',
      'Lưu trữ cục bộ 100% trên máy tính',
      'Xuất ảnh PNG xem thử trên điện thoại',
    ],
    ctaLabel: 'Tải bản Miễn phí',
  },
  {
    id: 'gia-dinh',
    name: 'Gia Đình',
    audience: 'Gia đình & một dòng họ cần lưu giữ, in ấn và nhắc giỗ',
    price: '199.000đ',
    unit: 'Thanh toán 1 lần · Cài tối đa 2 máy',
    recommended: true,
    features: [
      'Cài đặt bản quyền trọn đời cho 2 máy tính',
      'Không giới hạn số đời & số thành viên trong họ',
      'Xuất PDF Vector khổ lớn A3, A1, A0 sắc nét',
      'Lịch Vạn Niên 1800 – 2100 & xuất lịch giỗ .ics',
      'Mã hóa tệp gia phả chuẩn AES-256 bảo mật',
      'Viết Phả ký bằng Markdown kèm ảnh tư liệu',
    ],
    ctaLabel: 'Chọn gói Gia Đình (2 máy)',
  },
  {
    id: 'in-an-dong-ho',
    name: 'Đơn vị In ấn & Dòng họ',
    audience: 'Tiệm in ấn, thiết kế phả đồ & Ban liên lạc nhận làm nhiều họ',
    price: '999.000đ',
    unit: 'Thanh toán 1 lần · Cài tối đa 10 máy',
    features: [
      'Cài đặt đồng bộ cho 10 máy tính tại xưởng hoặc chi nhánh',
      'Quản lý nhiều dòng họ & tạo không giới hạn hồ sơ khách',
      'Xuất bản & in ấn khổ lớn không giới hạn số lần',
      'Trọn bộ khung hoa văn Hán – Nôm & viền cổ điển in bạt/lụa',
      'Nhập liệu nhanh từ Excel & gộp nhánh từ nhiều máy',
      'Hỗ trợ kỹ thuật 1-1 & bàn giao quy trình xuất file in chuẩn',
    ],
    ctaLabel: 'Đăng ký gói 10 máy',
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
              Mua một lần theo số máy, không phí duy trì hàng tháng
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#57534E]">
            Tách biệt rõ gói dùng cho gia đình (2 máy) và gói thương mại cho đơn vị in ấn, thiết kế gia phả chuyên nghiệp (10 máy).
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
                      Phổ biến nhất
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
                  onClick={() =>
                    onSelectPlan(
                      tier.id === 'khoi-dau'
                        ? 'Gói Khởi Đầu (Miễn phí - 1 máy)'
                        : tier.id === 'gia-dinh'
                          ? 'Gói Gia Đình (199.000đ - 2 máy)'
                          : 'Gói Đơn vị In ấn & Dòng họ (999.000đ - 10 máy)',
                    )
                  }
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
          Các đơn vị in ấn khi kích hoạt gói 10 máy được cấp quyền sử dụng thương mại để thiết kế và in phả đồ cho khách hàng không giới hạn số lượt xuất tệp.
        </p>
      </div>
    </section>
  );
}
