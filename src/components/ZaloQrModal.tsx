import {useEffect} from 'react';
import {Download, ExternalLink, QrCode, X} from 'lucide-react';
import {ResilientImage} from './ResilientImage';

interface ZaloQrModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ZaloQrModal({isOpen, onClose}: ZaloQrModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="zalo-qr-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1A1815]/60 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-[#E4DFD3] bg-[#FAF8F3] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E4DFD3] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 items-center justify-center rounded-md bg-[#0068FF] px-2 font-sans text-xs font-extrabold tracking-tight text-white">
              Zalo
            </span>
            <h2
              id="zalo-qr-modal-title"
              className="font-display text-lg font-semibold text-[#1A1815]"
            >
              Kết nối Zalo hỗ trợ
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng mã QR Zalo"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4DFD3] bg-[#FAF8F3] text-[#1A1815] transition-colors hover:bg-[#F2EFE7]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 text-center">
          <div className="mx-auto w-fit rounded-xl border border-[#E4DFD3] bg-white p-3 shadow-xs">
            <ResilientImage
              src="/assets/hinh-anh/ma-qr-zalo-ho-tro-viettree.png"
              alt="Mã QR Zalo hỗ trợ phần mềm VietTree"
              loading="eager"
              aspectClass="aspect-square"
              fallbackTitle="Mã QR Zalo VietTree"
              className="h-56 w-56 object-contain sm:h-64 sm:w-64"
            />
          </div>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-sm font-semibold text-[#1A1815]">
            <QrCode className="h-4 w-4 text-[#0068FF]" aria-hidden="true" />
            Quét mã QR bằng ứng dụng Zalo
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
            Mở Zalo trên điện thoại và quét mã phía trên để nhắn tin trực tiếp với đội ngũ hỗ trợ VietTree.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href="https://zalo.me/0978366106"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#0068FF] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0057D6]"
            >
              Mở Zalo ngay
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="/assets/hinh-anh/ma-qr-zalo-ho-tro-viettree.png"
              download="VietTree-Zalo-QR.png"
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#E4DFD3] bg-white px-4 py-2 text-xs font-semibold text-[#1A1815] whitespace-nowrap transition-colors hover:border-[#0068FF] hover:text-[#0068FF]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Lưu ảnh QR
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
