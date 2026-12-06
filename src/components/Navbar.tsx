import {useState} from 'react';
import {Menu, X} from 'lucide-react';

interface NavbarProps {
  onNavigate?: () => void;
}

const NAV_LINKS = [
  {href: '#tinh-nang', label: 'Tính năng'},
  {href: '#huong-dan', label: 'Hướng dẫn'},
  {href: '#bang-gia', label: 'Bảng giá'},
  {href: '#bai-viet', label: 'Bài viết'},
  {href: '#tai-ve', label: 'Liên hệ'},
];

export function Navbar({onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
    onNavigate?.();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DFD3] bg-[#FAF8F3]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark + wordmark */}
        <a
          href="#top"
          onClick={handleLinkClick}
          className="inline-flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight text-[#1A1815] sm:text-[1.75rem] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B93822]"
        >
          <img
            src="/assets/aistudio/viettree_ecb80882.png"
            alt="Logo VietTree"
            width={34}
            height={34}
            className="h-8 w-8 rounded-lg object-contain sm:h-9 sm:w-9"
          />
          <span>VietTree</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-base font-medium text-[#57534E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#1A1815] hover:underline hover:decoration-[#B93822]/60 hover:underline-offset-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B93822]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#tai-ve"
            onClick={handleLinkClick}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#B93822] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9C2C19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93822]"
          >
            Tải phần mềm
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4DFD3] bg-white text-[#1A1815] md:hidden focus-visible:outline-2 focus-visible:outline-[#B93822]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#E4DFD3] bg-[#FAF8F3] px-4 py-4 md:hidden"
        >
          <nav aria-label="Menu di động" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#1A1815] transition-colors hover:bg-[#F2EFE7]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#tai-ve"
              onClick={handleLinkClick}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#B93822] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9C2C19]"
            >
              Tải phần mềm VietTree
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
