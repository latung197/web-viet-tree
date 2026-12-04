export function FloatingContactButtons() {
  return (
    <aside
      aria-label="Liên hệ nhanh qua Zalo và Messenger"
      className="fixed right-4 bottom-5 z-30 flex flex-col gap-3 sm:right-6 sm:bottom-6"
    >
      {/* Prominent Zalo Button — direct Zalo chat link */}
      <a
        href="https://zalo.me/0978366106"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn tin Zalo hỗ trợ VietTree"
        title="Nhắn tin Zalo VietTree"
        className="group relative flex h-13 w-13 items-center justify-center rounded-full bg-[#0068FF] text-white shadow-lg ring-2 ring-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#0057D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068FF]"
      >
        <span className="font-sans text-[13px] font-extrabold tracking-tight leading-none select-none">
          Zalo
        </span>
        <span className="pointer-events-none absolute right-15 hidden rounded-md border border-[#E4DFD3] bg-[#1A1815] px-2.5 py-1 text-xs font-medium text-white whitespace-nowrap opacity-0 transition-opacity duration-150 group-hover:opacity-100 sm:block">
          Chat Zalo ngay
        </span>
      </a>

      {/* Prominent Messenger Button */}
      <a
        href="https://m.me/61597103061603"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn tin Messenger Fanpage VietTree"
        title="Nhắn tin Messenger Fanpage VietTree"
        className="group relative flex h-13 w-13 items-center justify-center rounded-full bg-[#0084FF] text-white shadow-lg ring-2 ring-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#0070DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0084FF]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          aria-hidden="true"
          fill="currentColor"
        >
          <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.91 1.46 5.5 3.74 7.2V22l3.43-1.88c.9.25 1.85.38 2.83.38 5.52 0 10-4.14 10-9.25S17.52 2 12 2Zm1 12.45-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72L13 14.45Z" />
        </svg>
        <span className="pointer-events-none absolute right-15 hidden rounded-md border border-[#E4DFD3] bg-[#1A1815] px-2.5 py-1 text-xs font-medium text-white whitespace-nowrap opacity-0 transition-opacity duration-150 group-hover:opacity-100 sm:block">
          Chat Messenger
        </span>
      </a>
    </aside>
  );
}
