import { PortfolioContent } from '../data/portfolioData';

interface FooterProps {
  content: PortfolioContent;
}

export function Footer({ content }: FooterProps) {
  return (
    <footer className="relative z-10 pb-12 pt-4">
      <div aria-hidden="true" className="mx-auto h-[3px] w-[min(514px,calc(100%-48px))] bg-white" />
      <nav aria-label="Footer navigation" className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-2 px-6">
        {content.footerLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-[16px] sm:text-[17px] font-bold text-white underline-offset-4 hover:underline"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <p className="mt-5 text-center text-[13px] text-ink-muted">
        © {new Date().getFullYear()} {content.fullHandle}
      </p>
    </footer>
  );
}
