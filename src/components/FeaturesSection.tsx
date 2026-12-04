import {CalendarDays, Lock, Printer} from 'lucide-react';
import {ResilientImage} from './ResilientImage';

export function FeaturesSection() {
  return (
    <section
      id="tinh-nang"
      className="border-b border-[#E4DFD3] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B93822]">
            Kiến trúc sản phẩm
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#1A1815] sm:text-4xl">
            Tối giản để người lớn tuổi dễ dùng, đủ sâu cho người biên soạn
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#57534E]">
            Mỗi tính năng trong VietTree được thiết kế xoay quanh nếp sinh hoạt gia đình Việt: tra cứu vai vế nhanh gọn, chuẩn xác ngày giỗ chạp và an toàn dữ liệu dài lâu.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 01: Wide 2-col featured capability with clean inline SVG lineage preview */}
          <div className="flex flex-col justify-between gap-8 rounded-xl border border-[#E4DFD3] bg-[#FAF8F3] p-6 sm:p-8 lg:col-span-2">
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-6">
                <h3 className="font-display text-xl font-semibold text-[#1A1815] sm:text-2xl">
                  01. Vẽ Phả đồ đa chi & Tự động tính Đời
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                  Hỗ trợ hàng nghìn thành viên mượt mà không giật lag. Tự động đánh số Đời, phân tách nhánh Nội – Ngoại và hiển thị rõ thứ tự Con trưởng – Con thứ.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#17594A]">
                  <span>• Sơ đồ đứng & ngang</span>
                  <span>• Tách nhánh Nội / Ngoại</span>
                  <span>• Tìm vai vế tức thì</span>
                </div>
              </div>

              {/* Clean interactive-look SVG tree illustration */}
              <div className="md:col-span-6">
                <div className="rounded-lg border border-[#E4DFD3] bg-white p-4">
                  <svg
                    viewBox="0 0 320 190"
                    role="img"
                    aria-label="Minh họa sơ đồ cây gia phả VietTree"
                    className="w-full h-auto"
                  >
                    {/* Connecting lines */}
                    <path
                      d="M160 44 V72 M78 72 H242 M78 72 V96 M242 72 V96 M40 132 V146 H116 V132 M78 132 V146 M242 132 V148"
                      fill="none"
                      stroke="#B48A3E"
                      strokeWidth="1.5"
                    />
                    {/* Root ancestor */}
                    <rect
                      x="98"
                      y="10"
                      width="124"
                      height="34"
                      rx="6"
                      fill="#FAF8F3"
                      stroke="#B93822"
                      strokeWidth="1.5"
                    />
                    <text
                      x="160"
                      y="25"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="#1A1815"
                    >
                      Đời 1 · Thủy Tổ
                    </text>
                    <text
                      x="160"
                      y="37"
                      textAnchor="middle"
                      fontSize="8"
                      fill="#57534E"
                    >
                      1824 – 1898
                    </text>

                    {/* Branch 1 */}
                    <rect
                      x="22"
                      y="96"
                      width="112"
                      height="36"
                      rx="6"
                      fill="#FAF8F3"
                      stroke="#17594A"
                      strokeWidth="1.25"
                    />
                    <text
                      x="78"
                      y="112"
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="600"
                      fill="#1A1815"
                    >
                      Đời 2 · Chi Trưởng
                    </text>
                    <text
                      x="78"
                      y="124"
                      textAnchor="middle"
                      fontSize="7.8"
                      fill="#57534E"
                    >
                      Cụ Nguyễn Văn An
                    </text>

                    {/* Branch 2 */}
                    <rect
                      x="186"
                      y="96"
                      width="112"
                      height="36"
                      rx="6"
                      fill="#FAF8F3"
                      stroke="#E4DFD3"
                      strokeWidth="1.25"
                    />
                    <text
                      x="242"
                      y="112"
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="600"
                      fill="#1A1815"
                    >
                      Đời 2 · Chi Thứ
                    </text>
                    <text
                      x="242"
                      y="124"
                      textAnchor="middle"
                      fontSize="7.8"
                      fill="#57534E"
                    >
                      Cụ Nguyễn Văn Bình
                    </text>

                    {/* Gen 3 Nodes */}
                    <rect
                      x="14"
                      y="148"
                      width="54"
                      height="28"
                      rx="5"
                      fill="#FFFFFF"
                      stroke="#E4DFD3"
                    />
                    <text
                      x="41"
                      y="165"
                      textAnchor="middle"
                      fontSize="8"
                      fill="#1A1815"
                    >
                      Đời 3 · Nam
                    </text>
                    <rect
                      x="88"
                      y="148"
                      width="54"
                      height="28"
                      rx="5"
                      fill="#FFFFFF"
                      stroke="#E4DFD3"
                    />
                    <text
                      x="115"
                      y="165"
                      textAnchor="middle"
                      fontSize="8"
                      fill="#1A1815"
                    >
                      Đời 3 · Mai
                    </text>
                    <rect
                      x="208"
                      y="148"
                      width="68"
                      height="28"
                      rx="5"
                      fill="#FFFFFF"
                      stroke="#E4DFD3"
                    />
                    <text
                      x="242"
                      y="165"
                      textAnchor="middle"
                      fontSize="8"
                      fill="#1A1815"
                    >
                      Đời 3 · Khang
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Card 02: Lunar calendar */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E4DFD3] bg-[#F2EFE7]/60 p-6 sm:p-8">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4DFD3] bg-white text-[#B93822]">
                <CalendarDays className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-[#1A1815]">
                02. Nhắc Ngày Giỗ Âm lịch
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                Tự động quy đổi ngày kỵ Âm lịch sang Dương lịch hàng năm, xử lý chuẩn tháng nhuận và xuất tệp <code className="font-mono text-xs text-[#9C2C19]">.ics</code> gửi vào lịch điện thoại của con cháu.
              </p>
            </div>
            <p className="mt-6 border-t border-[#E4DFD3] pt-4 font-mono text-xs text-[#57534E] tabular-nums">
              12/04 Âm lịch → 28/05/2026
            </p>
          </div>

          {/* Card 03: Offline security */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E4DFD3] bg-[#F2EFE7]/60 p-6 sm:p-8">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4DFD3] bg-white text-[#17594A]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-[#1A1815]">
                03. Bảo mật Ngoại tuyến
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                Không bắt buộc đăng tải thông tin huyết thống lên máy chủ công cộng. Tệp dữ liệu <code className="font-mono text-xs text-[#17594A]">.vtree</code> nằm trên máy bạn và được mã hóa AES-256.
              </p>
            </div>
            <p className="mt-6 border-t border-[#E4DFD3] pt-4 text-xs font-medium text-[#17594A]">
              Chủ động ẩn thông tin cá nhân khi chia sẻ
            </p>
          </div>

          {/* Card 04: Print & Report Showcase (2-col wide) */}
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#E4DFD3] bg-[#FAF8F3] p-6 sm:p-8 lg:col-span-2">
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4DFD3] bg-white text-[#B93822]">
                  <Printer className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#1A1815]">
                  04. Báo cáo & In Phả đồ Khổ lớn
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                  Xem trước đúng như bản in thật, hỗ trợ in thẳng ra giấy, xuất PDF Vector, bảng tính Excel, CSV với đầy đủ ngày mất Dương – Âm lịch và Can Chi.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-[#17594A]">
                  <span>• In ra giấy / PDF</span>
                  <span>• Lưu Excel / CSV</span>
                </div>
                <a
                  href="#mau-pha-do"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B93822] transition-colors hover:text-[#9C2C19]"
                >
                  Xem bộ mẫu rồng tre & tối giản →
                </a>
              </div>

              <div className="md:col-span-7">
                <div className="overflow-hidden rounded-lg border border-[#E4DFD3] bg-white">
                  <ResilientImage
                    src="/assets/aistudio/image_f1bde548.png"
                    alt="Mẫu báo cáo Cây gia phả dạng bảng và xem trước bản in trên phần mềm VietTree"
                    aspectClass="aspect-[16/9]"
                    fallbackTitle="Mẫu Báo cáo & In ấn VietTree"
                    className="aspect-[16/9] w-full object-contain bg-[#FAF8F3]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
