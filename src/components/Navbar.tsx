import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  wordmark: string;
}

const NAV_ITEMS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'DESIGN WORK', href: '#design-work' },
  { label: 'VIDEO WORK', href: '#video-work' },
  { label: 'CONTACT', href: '#contact' },
];

export function Navbar({ wordmark }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#111111]/12 bg-[#FFFFFF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Left: Personal Wordmark */}
        <a
          href="#about"
          className="font-display text-xl tracking-wide text-[#111111] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
        >
          <span className="inline-block border-b-2 border-[#B7FF00] pb-0.5">{wordmark}</span>
        </a>

        {/* Right: Navigation Links + Primary CTA */}
        <div className="hidden items-center gap-8 md:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-ui relative py-1 text-xs font-semibold tracking-wider text-[#111111] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#111111] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#B7FF00] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="font-ui group inline-flex items-center gap-1.5 border border-[#111111] bg-[#111111] px-4 py-2 text-xs font-semibold tracking-wider text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B7FF00] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
          >
            LET&apos;S TALK
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#111111]/20 bg-[#FFFFFF] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#B7FF00] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#111111]/12 bg-[#FFFFFF] px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-ui border-b border-[#111111]/10 py-2.5 text-sm font-semibold tracking-wider text-[#111111] transition-colors hover:text-[#111111]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="font-ui mt-2 inline-flex items-center justify-center gap-1.5 border border-[#111111] bg-[#B7FF00] px-4 py-3 text-xs font-semibold tracking-wider text-[#111111]"
            >
              LET&apos;S TALK
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
