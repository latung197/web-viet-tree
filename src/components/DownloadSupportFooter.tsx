import {useState} from 'react';
import {
  CheckCircle2,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  QrCode,
} from 'lucide-react';

const OFFICIAL_RELEASE = {
  version: 'v0.1.0',
  label: 'Bộ cài đặt Windows (.exe)',
  arch: 'Windows 64-bit · Trình cài đặt chuẩn',
  downloadUrl:
    'https://github.com/latung197/updateviettree/releases/download/v0.1.0/VietTree-Setup-0.1.0.exe',
  requirement: 'Windows 10 / 11 (64-bit)',
};

function ZaloIcon() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white font-sans text-[11px] font-extrabold tracking-tight text-[#0068FF] shadow-sm leading-none"
    >
      Zalo
    </span>
  );
}

function MessengerIcon() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#0084FF] shadow-sm"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.91 1.46 5.5 3.74 7.2V22l3.43-1.88c.9.25 1.85.38 2.83.38 5.52 0 10-4.14 10-9.25S17.52 2 12 2Zm1 12.45-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72L13 14.45Z" />
      </svg>
    </span>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
      <path d="M21.94 4.66a1.1 1.1 0 0 0-1.15-.18L3.16 11.28a1 1 0 0 0 .06 1.88l4.47 1.46 1.73 5.29a.8.8 0 0 0 1.32.33l2.52-2.46 4.4 3.24a1.1 1.1 0 0 0 1.72-.66l2.8-14.54a1.1 1.1 0 0 0-.24-.96ZM9.56 14.08l8.18-5.16-6.52 6.08-.29 3.04-1.37-3.96Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M15.12 13.5l.44-2.86h-2.75V8.78c0-.78.38-1.54 1.61-1.54h1.25V4.8s-1.13-.19-2.22-.19c-2.26 0-3.74 1.37-3.74 3.85v2.18H7.2v2.86h2.51V21h3.1v-7.5h2.31z"
      />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="#FF0000"
        d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 1.96C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58Z"
      />
      <path fill="#FFFFFF" d="M9.75 15.02V8.98L15.2 12l-5.45 3.02Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#0F0F12" />
      <path
        fill="#25F4EE"
        d="M15.86 7.5a3.7 3.7 0 0 1-2.28-2.9V4.2h-2.18v9.44a2.06 2.06 0 0 1-2.06 1.84 2.06 2.06 0 0 1-2.06-2.06 2.06 2.06 0 0 1 2.06-2.06c.22 0 .43.03.62.09V9.2a4.33 4.33 0 0 0-.62-.05 4.26 4.26 0 0 0-4.26 4.26 4.26 4.26 0 0 0 4.26 4.26 4.26 4.26 0 0 0 4.26-4.26V8.95a5.9 5.9 0 0 0 3.38 1.07V7.83c-.4 0-.77-.12-1.12-.33Z"
      />
      <path
        fill="#FE2C55"
        d="M16.58 8.05a3.7 3.7 0 0 1-2.28-2.9V4.75h-2.18v9.44a2.06 2.06 0 0 1-2.06 1.84 2.06 2.06 0 0 1-2.06-2.06 2.06 2.06 0 0 1 2.06-2.06c.22 0 .43.03.62.09V9.75a4.33 4.33 0 0 0-.62-.05A4.26 4.26 0 0 0 5.8 13.96a4.26 4.26 0 0 0 4.26 4.26 4.26 4.26 0 0 0 4.26-4.26V9.5a5.9 5.9 0 0 0 3.38 1.07V8.38c-.4 0-.77-.12-1.12-.33Z"
      />
      <path
        fill="#FFFFFF"
        d="M16.22 7.78a3.7 3.7 0 0 1-2.28-2.9V4.48h-2.18v9.44a2.06 2.06 0 0 1-2.06 1.84 2.06 2.06 0 0 1-2.06-2.06 2.06 2.06 0 0 1 2.06-2.06c.22 0 .43.03.62.09V9.48a4.33 4.33 0 0 0-.62-.05 4.26 4.26 0 0 0-4.26 4.26 4.26 4.26 0 0 0 4.26 4.26 4.26 4.26 0 0 0 4.26-4.26V9.23a5.9 5.9 0 0 0 3.38 1.07V8.11c-.4 0-.77-.12-1.12-.33Z"
      />
    </svg>
  );
}

const SOCIAL_CHANNELS = [
  {
    name: 'Facebook',
    label: 'Fanpage Facebook VietTree',
    href: 'https://www.facebook.com/profile.php?id=61597103061603',
    icon: FacebookIcon,
    buttonClass:
      'border-[#1877F2]/30 bg-[#1877F2]/[0.06] text-[#1877F2] hover:border-[#1877F2] hover:bg-[#1877F2]/[0.12]',
  },
  {
    name: 'YouTube',
    label: 'Kênh YouTube hướng dẫn VietTree',
    href: 'https://www.youtube.com/@TungLe-wl4dx',
    icon: YouTubeIcon,
    buttonClass:
      'border-[#FF0000]/30 bg-[#FF0000]/[0.05] text-[#CC0000] hover:border-[#FF0000] hover:bg-[#FF0000]/[0.11]',
  },
  {
    name: 'TikTok',
    label: 'Kênh TikTok VietTree',
    href: 'https://www.tiktok.com/@phanmemviettree',
    icon: TikTokIcon,
    buttonClass:
      'border-[#1A1815]/25 bg-[#1A1815]/[0.05] text-[#1A1815] hover:border-[#1A1815] hover:bg-[#1A1815]/[0.1]',
  },
];

interface DownloadSupportFooterProps {
  selectedPlanNotice: string | null;
  onOpenZalo: () => void;
}

export function DownloadSupportFooter({
  selectedPlanNotice,
  onOpenZalo,
}: DownloadSupportFooterProps) {
  const [downloadStarted, setDownloadStarted] = useState<boolean>(false);

  return (
    <>
      {/* Download & Direct Support Zone */}
      <section
        id="tai-ve"
        className="border-b border-[#E4DFD3] bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Official Windows Software Downloads & Info */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B93822]">
                Tải phần mềm VietTree {OFFICIAL_RELEASE.version}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#1A1815]">
                Phiên bản chính thức dành cho Windows
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                Bộ cài đặt gọn nhẹ tối ưu cho Windows 10 và Windows 11, không quảng cáo, hoạt động hoàn toàn ngoại tuyến.
              </p>

              {/* Official Windows Download Card */}
              <div className="mt-7 rounded-xl border border-[#E4DFD3] bg-[#FAF8F3] p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-[#1A1815]">
                    {OFFICIAL_RELEASE.label}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#17594A]">
                    {OFFICIAL_RELEASE.version}
                  </span>
                </div>

                <p className="mt-1 text-xs text-[#57534E]">
                  {OFFICIAL_RELEASE.arch} · {OFFICIAL_RELEASE.requirement}
                </p>

                <a
                  href={OFFICIAL_RELEASE.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDownloadStarted(true)}
                  className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#B93822] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9C2C19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93822]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Tải xuống VietTree {OFFICIAL_RELEASE.version} (.exe)
                </a>

                {downloadStarted && (
                  <p className="mt-3 flex items-start gap-2 rounded-lg border border-[#17594A]/30 bg-[#17594A]/8 px-3.5 py-2.5 text-xs leading-relaxed text-[#17594A]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Đang tải bộ cài đặt <strong>VietTree {OFFICIAL_RELEASE.version}</strong> cho Windows. Nếu trình duyệt chưa tự tải hoặc cần hỗ trợ cài đặt từ xa, hãy nhắn ngay qua Zalo hoặc Messenger bên cạnh.
                    </span>
                  </p>
                )}
              </div>

              {/* Email + Office + Official Social Channels */}
              <div className="mt-8 space-y-6 border-t border-[#E4DFD3] pt-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B93822]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#1A1815]">
                        Email hỗ trợ kỹ thuật
                      </p>
                      <a
                        href="mailto:phanmemviettree@gmail.com"
                        className="mt-0.5 block text-sm font-medium text-[#1A1815] underline decoration-[#E4DFD3] underline-offset-4 hover:text-[#B93822]"
                      >
                        phanmemviettree@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#17594A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#1A1815]">
                        Văn phòng hỗ trợ
                      </p>
                      <p className="mt-0.5 text-sm text-[#57534E]">Hà Nội</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#1A1815]">
                    Fanpage & Kênh video hướng dẫn
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                    {SOCIAL_CHANNELS.map((social) => {
                      const IconComponent = social.icon;
                      return (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 ${social.buttonClass}`}
                        >
                          <IconComponent />
                          <span>{social.name}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Prominent Instant Contact (Zalo, Messenger & QR) */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-[#E4DFD3] bg-[#FAF8F3] p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#17594A]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Liên hệ hỗ trợ kỹ thuật & đăng ký bản quyền
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#1A1815]">
                  Nhắn tin trực tiếp với đội ngũ VietTree
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  Hỗ trợ miễn phí chuyển dữ liệu từ Excel, khôi phục tệp phả cũ, hướng dẫn cài đặt từ xa trên Windows và cấp mã bản quyền nhanh chóng.
                </p>

                {selectedPlanNotice && (
                  <div className="mt-4 rounded-lg border border-[#17594A]/35 bg-white px-4 py-3 text-xs leading-relaxed text-[#17594A]">
                    Bạn đang quan tâm: <strong>{selectedPlanNotice}</strong>. Hãy bấm nút Zalo hoặc Messenger bên dưới để được kích hoạt ngay.
                  </div>
                )}

                {/* Radiant Glowing Zalo & Messenger Call-to-Action Buttons */}
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <a
                    href="https://zalo.me/0978366106"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Liên hệ ngay qua Zalo VietTree"
                    className="halo-zalo halo-ring-zalo group relative flex items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-[#0068FF] to-[#0EA5E9] px-4 py-3.5 text-white ring-2 ring-white transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068FF]"
                  >
                    <div className="flex items-center gap-3">
                      <ZaloIcon />
                      <div>
                        <p className="text-xs font-medium text-white/90">
                          Zalo hỗ trợ
                        </p>
                        <p className="text-sm font-bold tracking-wide text-white">
                          Liên hệ ngay
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                      Chat
                    </span>
                  </a>

                  <a
                    href="https://m.me/61597103061603"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Liên hệ ngay qua Messenger Fanpage VietTree"
                    className="halo-messenger halo-ring-messenger group relative flex items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-[#0084FF] via-[#6366F1] to-[#A855F7] px-4 py-3.5 text-white ring-2 ring-white transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0084FF]"
                  >
                    <div className="flex items-center gap-3">
                      <MessengerIcon />
                      <div>
                        <p className="text-xs font-medium text-white/90">
                          Messenger
                        </p>
                        <p className="text-sm font-bold tracking-wide text-white">
                          Liên hệ ngay
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                      Chat
                    </span>
                  </a>
                </div>

                {/* Telegram Secondary Link */}
                <div className="mt-4 flex items-center justify-between rounded-lg border border-[#E4DFD3] bg-white px-4 py-2.5">
                  <span className="text-xs font-medium text-[#57534E]">
                    Hoặc nhắn qua kênh Telegram chính thức
                  </span>
                  <a
                    href="https://t.me/phanmemviettree"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Liên hệ nhanh qua Telegram"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#229ED9] hover:underline"
                  >
                    <TelegramIcon />
                    <span>Telegram</span>
                  </a>
                </div>

                {/* Scannable Zalo QR Card */}
                <button
                  type="button"
                  onClick={onOpenZalo}
                  className="mt-5 flex w-full items-center gap-4 rounded-xl border border-[#E4DFD3] bg-white p-3.5 text-left transition-colors hover:border-[#0068FF]/60"
                >
                  <img
                    src="/assets/hinh-anh/ma-qr-zalo-ho-tro-viettree.png"
                    alt="Mã QR Zalo hỗ trợ VietTree"
                    className="h-20 w-20 shrink-0 rounded-lg border border-[#E4DFD3] bg-white p-1 object-contain"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0068FF]">
                      <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Quét mã QR Zalo · Liên hệ ngay</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                      Mở Zalo trên điện thoại và quét trực tiếp mã QR này, hoặc bấm vào đây để phóng to mã.
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#FAF8F3] py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-[#1A1815]"
            >
              <img
                src="/assets/hinh-anh/logo-viettree.png"
                alt="Logo VietTree"
                width={28}
                height={28}
                className="h-7 w-7 rounded-md object-contain"
              />
              <span>VietTree</span>
            </a>
            <p className="mt-1.5 text-xs text-[#57534E]">
              Phần mềm Quản lý Gia phả Việt Nam cho Windows · Văn phòng hỗ trợ: Hà Nội.
            </p>
          </div>

          <nav
            aria-label="Liên kết chân trang"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#57534E]"
          >
            <a href="#tinh-nang" className="hover:text-[#1A1815]">
              Tính năng
            </a>
            <a href="#huong-dan" className="hover:text-[#1A1815]">
              Hướng dẫn
            </a>
            <a href="#bang-gia" className="hover:text-[#1A1815]">
              Bảng giá
            </a>
            <a href="#bai-viet" className="hover:text-[#1A1815]">
              Bài viết
            </a>
            <a href="#tai-ve" className="hover:text-[#1A1815]">
              Tải phần mềm
            </a>
            <a href="/bai-viet/" className="hover:text-[#1A1815]">
              Tất cả bài viết
            </a>
            <a href="/huong-dan/" className="hover:text-[#1A1815]">
              Hướng dẫn chi tiết
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {SOCIAL_CHANNELS.map((social) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={`footer-${social.name}`}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-all duration-200 hover:-translate-y-0.5 ${social.buttonClass}`}
                >
                  <IconComponent />
                </a>
              );
            })}
            <span className="ml-2 text-xs text-[#78716C]">
              © 2026 VietTree
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
