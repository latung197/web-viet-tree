import {useEffect, useState, type FormEvent} from 'react';
import {
  CheckCircle2,
  Download,
  Mail,
  MapPin,
  MessageSquare,
} from 'lucide-react';

const OFFICIAL_RELEASE = {
  version: 'v0.1.1',
  label: 'Bộ cài đặt Windows (.exe)',
  arch: 'Windows 64-bit · Trình cài đặt chuẩn',
  downloadUrl:
    'https://github.com/latung197/updateviettree/releases/download/v0.1.1/VietTree-Setup-0.1.1.exe',
  requirement: 'Windows 10 / 11 (64-bit)',
};

function ZaloIcon() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-5 items-center justify-center rounded bg-[#0068FF] px-1.5 font-sans text-[10px] font-extrabold tracking-tight text-white leading-none"
    >
      Zalo
    </span>
  );
}

function MessengerIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.91 1.46 5.5 3.74 7.2V22l3.43-1.88c.9.25 1.85.38 2.83.38 5.52 0 10-4.14 10-9.25S17.52 2 12 2Zm1 12.45-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72L13 14.45Z" />
    </svg>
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
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
      <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.54-1.5h1.65V4.62c-.29-.04-1.26-.12-2.4-.12-2.38 0-4 1.45-4 4.12v2.28H7.6V14h2.7v8h3.2Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.3 0 .59.04.86.12V9a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.15 15.3 6.34 6.34 0 0 0 9.49 21.6a6.34 6.34 0 0 0 6.34-6.34V8.42a8.2 8.2 0 0 0 4.76 1.52V6.5c-.34 0-.68.07-1 .19Z" />
    </svg>
  );
}

const DIRECT_CONTACT_CHANNELS = [
  {
    name: 'Zalo',
    href: 'https://zalo.me/0978366106',
    icon: ZaloIcon,
    accentClass: 'hover:border-[#0068FF] hover:text-[#0068FF]',
  },
  {
    name: 'Messenger',
    href: 'https://m.me/61597103061603',
    icon: MessengerIcon,
    accentClass: 'hover:border-[#0084FF] hover:text-[#0084FF]',
  },
  {
    name: 'Telegram',
    href: 'https://t.me/phanmemviettree',
    icon: TelegramIcon,
    accentClass: 'hover:border-[#229ED9] hover:text-[#229ED9]',
  },
];

const SOCIAL_CHANNELS = [
  {
    name: 'Facebook',
    label: 'Fanpage Facebook VietTree',
    href: 'https://www.facebook.com/profile.php?id=61597103061603',
    icon: FacebookIcon,
  },
  {
    name: 'YouTube',
    label: 'Kênh YouTube hướng dẫn VietTree',
    href: 'https://www.youtube.com/@TungLe-wl4dx',
    icon: YouTubeIcon,
  },
  {
    name: 'TikTok',
    label: 'Kênh TikTok VietTree',
    href: 'https://www.tiktok.com/@phanmemviettree',
    icon: TikTokIcon,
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

  // Support form state
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [topic, setTopic] = useState('Hỗ trợ cài đặt & sử dụng');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    name: string;
    contact: string;
  } | null>(null);

  useEffect(() => {
    if (selectedPlanNotice) {
      setTopic(`Đăng ký bản quyền: ${selectedPlanNotice}`);
    }
  }, [selectedPlanNotice]);

  const handleSupportSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = fullName.trim();
    const trimmedContact = contactInfo.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setFormError('Vui lòng nhập họ và tên của bạn.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = trimmedContact.replace(/[\s.-]/g, '');
    const phoneRegex = /^(\+84|0)[0-9]{8,10}$/;

    if (!emailRegex.test(trimmedContact) && !phoneRegex.test(phoneDigits)) {
      setFormError(
        'Vui lòng nhập đúng định dạng Email hoặc Số Zalo liên hệ.',
      );
      return;
    }

    if (trimmedMessage.length < 10) {
      setFormError('Vui lòng mô tả ngắn gọn câu hỏi hoặc vấn đề (tối thiểu 10 ký tự).');
      return;
    }

    setSubmittedReceipt({
      name: trimmedName,
      contact: trimmedContact,
    });
    setFullName('');
    setContactInfo('');
    setMessage('');
  };

  return (
    <>
      {/* Download & Support Zone at the bottom of the page */}
      <section
        id="tai-ve"
        className="border-b border-[#E4DFD3] bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Official Windows Software Downloads & Direct Contact */}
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
                      Đang tải bộ cài đặt <strong>VietTree {OFFICIAL_RELEASE.version}</strong> cho Windows. Nếu trình duyệt chưa tự tải hoặc cần hỗ trợ cài đặt từ xa, hãy nhắn qua Zalo hoặc biểu mẫu bên cạnh.
                    </span>
                  </p>
                )}
              </div>

              {/* Direct Support Contact Channels (Email + Office + Instant Chat + Socials) */}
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

                {/* Click-to-contact messaging icons: Zalo QR, Messenger, Telegram */}
                <div>
                  <p className="text-xs font-semibold text-[#1A1815]">
                    Nhắn tin hỗ trợ trực tiếp
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                    {DIRECT_CONTACT_CHANNELS.map((item) => {
                      const IconComponent = item.icon;
                      return (
                        <a
                          key={item.name}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Liên hệ nhanh qua ${item.name}`}
                          className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E4DFD3] bg-[#FAF8F3] px-3.5 py-2 text-xs font-semibold text-[#1A1815] transition-colors ${item.accentClass}`}
                        >
                          <IconComponent />
                          <span>{item.name}</span>
                        </a>
                      );
                    })}
                  </div>

                  {/* Scannable Zalo QR Card */}
                  <button
                    type="button"
                    onClick={onOpenZalo}
                    className="mt-3.5 flex w-full items-center gap-3.5 rounded-xl border border-[#E4DFD3] bg-[#FAF8F3] p-3 text-left transition-colors hover:border-[#0068FF]/60"
                  >
                    <img
                      src="/assets/aistudio/image_a91b6ad5.png"
                      alt="Mã QR Zalo hỗ trợ VietTree"
                      className="h-18 w-18 shrink-0 rounded-lg border border-[#E4DFD3] bg-white p-1 object-contain"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#1A1815]">
                        Quét mã QR để nhắn Zalo VietTree
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#57534E]">
                        Mở Zalo trên điện thoại và quét trực tiếp hoặc bấm vào đây để phóng to mã QR.
                      </p>
                    </div>
                  </button>
                </div>

                {/* Official Social Channels: Facebook, YouTube, TikTok */}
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
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E4DFD3] bg-white px-3.5 py-2 text-xs font-semibold text-[#57534E] transition-colors hover:border-[#B93822]/50 hover:text-[#B93822]"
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

            {/* Right Column: Technical Support Request Form */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-[#E4DFD3] bg-[#FAF8F3] p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#17594A]">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Liên hệ hỗ trợ kỹ thuật & đăng ký bản quyền
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#1A1815]">
                  Gửi yêu cầu cho đội ngũ VietTree
                </h3>
                <p className="mt-2 text-sm text-[#57534E]">
                  Chúng tôi hỗ trợ miễn phí chuyển dữ liệu từ Excel, khôi phục tệp phả cũ và cài đặt từ xa trên Windows.
                </p>

                {selectedPlanNotice && (
                  <div className="mt-4 rounded-lg border border-[#17594A]/30 bg-white px-4 py-2.5 text-xs font-medium text-[#17594A]">
                    Bạn đang chọn: <strong>{selectedPlanNotice}</strong>
                  </div>
                )}

                {submittedReceipt ? (
                  <div className="mt-6 rounded-xl border border-[#17594A]/35 bg-white p-6">
                    <p className="font-display text-lg font-semibold text-[#17594A]">
                      Đã tiếp nhận yêu cầu hỗ trợ
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                      Cảm ơn <strong>{submittedReceipt.name}</strong>. Kỹ thuật viên VietTree sẽ phản hồi tới{' '}
                      <span className="font-medium text-[#1A1815]">
                        {submittedReceipt.contact}
                      </span>{' '}
                      trong thời gian sớm nhất.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedReceipt(null)}
                      className="mt-5 rounded-lg border border-[#E4DFD3] bg-[#FAF8F3] px-4 py-2 text-xs font-semibold text-[#1A1815] hover:bg-[#F2EFE7]"
                    >
                      Gửi yêu cầu khác
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSupportSubmit} className="mt-6 space-y-4" noValidate>
                    <div>
                      <label
                        htmlFor="support-name"
                        className="block text-xs font-semibold text-[#1A1815]"
                      >
                        Họ và tên
                      </label>
                      <input
                        id="support-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ví dụ: Nguyễn Văn Minh"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E4DFD3] bg-white px-3.5 py-2 text-sm text-[#1A1815] placeholder:text-[#78716C] focus:border-[#B93822] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="support-contact"
                        className="block text-xs font-semibold text-[#1A1815]"
                      >
                        Email hoặc Số Zalo liên hệ
                      </label>
                      <input
                        id="support-contact"
                        type="text"
                        required
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder="email@example.com hoặc số Zalo"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E4DFD3] bg-white px-3.5 py-2 text-sm text-[#1A1815] placeholder:text-[#78716C] focus:border-[#B93822] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="support-topic"
                        className="block text-xs font-semibold text-[#1A1815]"
                      >
                        Nhu cầu hỗ trợ
                      </label>
                      <select
                        id="support-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E4DFD3] bg-white px-3.5 py-2 text-sm text-[#1A1815] focus:border-[#B93822] focus:outline-none"
                      >
                        <option value="Hỗ trợ cài đặt & sử dụng">
                          Hỗ trợ cài đặt & sử dụng
                        </option>
                        <option value="Chuyển dữ liệu từ Excel / phần mềm khác">
                          Chuyển dữ liệu từ Excel / phần mềm khác
                        </option>
                        <option value="Đăng ký bản quyền: Gói Khởi Đầu (Miễn phí - 1 máy)">
                          Đăng ký bản quyền: Gói Khởi Đầu (Miễn phí - 1 máy)
                        </option>
                        <option value="Đăng ký bản quyền: Gói Gia Đình (199.000đ - 2 máy)">
                          Đăng ký bản quyền: Gói Gia Đình (199.000đ - 2 máy)
                        </option>
                        <option value="Đăng ký bản quyền: Gói Đơn vị In ấn & Dòng họ (999.000đ - 10 máy)">
                          Đăng ký bản quyền: Gói Đơn vị In ấn & Dòng họ (999.000đ - 10 máy)
                        </option>
                        <option value="Tư vấn in phả đồ khổ lớn A0">
                          Tư vấn in phả đồ khổ lớn A0
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="support-message"
                        className="block text-xs font-semibold text-[#1A1815]"
                      >
                        Nội dung chi tiết
                      </label>
                      <textarea
                        id="support-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Mô tả phiên bản Windows hoặc nhu cầu lập phả hệ / in ấn của bạn..."
                        className="mt-1.5 w-full rounded-lg border border-[#E4DFD3] bg-white px-3.5 py-2.5 text-sm text-[#1A1815] placeholder:text-[#78716C] focus:border-[#B93822] focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p
                        role="alert"
                        className="rounded-lg border border-[#B93822]/30 bg-[#B93822]/8 px-3.5 py-2.5 text-xs font-medium text-[#9C2C19]"
                      >
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="min-h-[46px] w-full rounded-lg bg-[#1A1815] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#332E28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1815]"
                    >
                      Gửi yêu cầu hỗ trợ
                    </button>
                  </form>
                )}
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
                src="/assets/aistudio/viettree_ecb80882.png"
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
              Bài viết Markdown
            </a>
            <a href="#tai-ve" className="hover:text-[#1A1815]">
              Tải phần mềm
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
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4DFD3] bg-white text-[#57534E] transition-colors hover:border-[#B93822]/50 hover:text-[#B93822]"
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
