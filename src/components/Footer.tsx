import { ArrowUp } from 'lucide-react';
import type { SocialLinkItem } from '../data/portfolioConfig';

interface FooterProps {
  name: string;
  socialLinks: SocialLinkItem[];
}

export function Footer({ name, socialLinks }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#111111] bg-[#111111] py-12 text-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-[#FFFFFF]/15 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-display text-3xl tracking-wide uppercase text-[#FFFFFF] md:text-4xl">
              {name}
            </p>
            <p className="font-display mt-2 text-lg tracking-wider text-[#B7FF00] uppercase">
              THINK CREATIVE. CREATE BOLDLY.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 font-ui text-xs font-semibold tracking-widest uppercase"
          >
            <a href="#about" className="text-[#FFFFFF]/80 transition-colors hover:text-[#B7FF00]">
              ABOUT
            </a>
            <a
              href="#design-work"
              className="text-[#FFFFFF]/80 transition-colors hover:text-[#B7FF00]"
            >
              DESIGN WORK
            </a>
            <a
              href="#video-work"
              className="text-[#FFFFFF]/80 transition-colors hover:text-[#B7FF00]"
            >
              VIDEO WORK
            </a>
            <a href="#contact" className="text-[#FFFFFF]/80 transition-colors hover:text-[#B7FF00]">
              CONTACT
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-5 font-ui text-xs text-[#FFFFFF]/65">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target={social.id === 'email' ? undefined : '_blank'}
                rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                className="uppercase tracking-wider transition-colors hover:text-[#B7FF00]"
              >
                {social.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <p className="font-ui text-xs tracking-wider text-[#FFFFFF]/55 uppercase">
              © {currentYear} {name}. ALL RIGHTS RESERVED.
            </p>
            <a
              href="#about"
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#FFFFFF]/25 text-[#FFFFFF] transition-colors hover:border-[#B7FF00] hover:bg-[#B7FF00] hover:text-[#111111]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
