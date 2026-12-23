import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { href: '#manifesto', label: 'Manifesto' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#arquitetura', label: 'Arquitetura' },
  { href: '#laboratorio', label: 'Laboratório' },
];

interface HeaderProps {
  activeSection: string;
  progressRef: React.RefObject<HTMLDivElement | null>;
}

export function Header({ activeSection, progressRef }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 h-16 border-b border-[var(--ln-line-on-dark)] bg-[#0e0f0c]/92 backdrop-blur-md">
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-[var(--ln-volt)] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />

      <div className="mx-auto flex h-full w-full max-w-[1280px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zona 1: Logo FS // Fernando Silva */}
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#f5f5f0] transition-colors duration-150 hover:text-[var(--ln-volt)]"
        >
          <span className="font-display inline-flex h-8 items-center justify-center bg-[var(--ln-volt)] px-2 text-lg font-black leading-none tracking-[0.04em] text-[#0a0a0a]">
            {PROFILE.monogram}
          </span>
          <span
            aria-hidden="true"
            className="font-mono-data text-sm font-medium text-[#6e6e68]"
          >
            //
          </span>
          <span className="font-display text-2xl font-extrabold uppercase tracking-[0.06em]">
            {PROFILE.name}
          </span>
        </a>

        {/* Zona 2: Links limpos de navegação */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const id = item.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 ${
                  isActive ? 'text-[#f3f3ec]' : 'text-[#b6b8af] hover:text-[#f3f3ec]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--ln-volt)] transition-transform duration-150 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zona 3: 1 ação principal */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contato"
            className="hidden h-10 shrink-0 items-center justify-center whitespace-nowrap bg-[var(--ln-volt)] px-5 text-xs font-bold uppercase tracking-[0.08em] text-[#0e0f0c] transition-colors duration-150 hover:bg-[#f3f3ec] md:inline-flex"
          >
            Contato
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#f3f3ec]/25 text-[#f3f3ec] transition-colors hover:border-[var(--ln-volt)] hover:text-[var(--ln-volt)] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <div
        id="mobile-nav"
        className={`fixed inset-x-0 bottom-0 top-16 flex flex-col justify-between bg-[#0e0f0c] px-6 py-10 transition-all duration-200 md:hidden ${
          menuOpen
            ? 'pointer-events-auto translate-x-0 opacity-100'
            : 'pointer-events-none translate-x-full opacity-0'
        }`}
      >
        <nav aria-label="Navegação mobile" className="flex flex-col gap-5">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-baseline gap-4 border-b border-[var(--ln-line-on-dark)] pb-4"
            >
              <span className="font-mono-data text-xs text-[var(--ln-volt)]">
                0{idx + 1}
              </span>
              <span className="font-display text-5xl font-extrabold uppercase tracking-[0.02em] text-[#f3f3ec]">
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          onClick={() => setMenuOpen(false)}
          className="inline-flex h-12 w-full items-center justify-center bg-[var(--ln-volt)] text-sm font-bold uppercase tracking-[0.08em] text-[#0e0f0c]"
        >
          Ir para Contato
        </a>
      </div>
    </header>
  );
}
