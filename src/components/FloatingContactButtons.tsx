export function FloatingContactButtons() {
  return (
    <aside
      aria-label="Liên hệ nhanh qua Zalo và Messenger"
      className="fixed right-4 bottom-5 z-30 flex flex-col items-end gap-3.5 sm:right-6 sm:bottom-6"
    >
      {/* Prominent Glowing Zalo Button */}
      <a
        href="https://zalo.me/0978366106"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Liên hệ ngay qua Zalo VietTree"
        title="Zalo · Liên hệ ngay"
        className="halo-zalo halo-ring-zalo group relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0068FF] to-[#0EA5E9] py-2 pl-2.5 pr-4 text-white ring-2 ring-white/95 transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068FF]"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-sans text-[12px] font-extrabold tracking-tight text-[#0068FF] shadow-sm leading-none select-none">
          Zalo
        </span>
        <span className="flex flex-col text-left leading-tight">
          <span className="text-[11px] font-medium text-white/90">
            Hỗ trợ nhanh
          </span>
          <span className="text-xs font-bold tracking-wide text-white whitespace-nowrap">
            Liên hệ ngay
          </span>
        </span>
      </a>

      {/* Prominent Glowing Messenger Button */}
      <a
        href="https://m.me/61597103061603"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Liên hệ ngay qua Messenger Fanpage VietTree"
        title="Messenger · Liên hệ ngay"
        className="halo-messenger halo-ring-messenger group relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0084FF] via-[#6366F1] to-[#A855F7] py-2 pl-2.5 pr-4 text-white ring-2 ring-white/95 transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0084FF]"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0084FF] shadow-sm">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            aria-hidden="true"
            fill="currentColor"
          >
            <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.91 1.46 5.5 3.74 7.2V22l3.43-1.88c.9.25 1.85.38 2.83.38 5.52 0 10-4.14 10-9.25S17.52 2 12 2Zm1 12.45-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72L13 14.45Z" />
          </svg>
        </span>
        <span className="flex flex-col text-left leading-tight">
          <span className="text-[11px] font-medium text-white/90">
            Messenger
          </span>
          <span className="text-xs font-bold tracking-wide text-white whitespace-nowrap">
            Liên hệ ngay
          </span>
        </span>
      </a>
    </aside>
  );
}
