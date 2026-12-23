import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { CaseEntry } from '../data/portfolio';

interface CaseModalProps {
  entry: CaseEntry | null;
  onClose: () => void;
}

export function CaseModal({ entry, onClose }: CaseModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!entry) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [entry, onClose]);

  if (!entry) return null;

  return (
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="no-print fixed inset-0 z-[70] flex items-center justify-center bg-[#070806]/88 p-4 backdrop-blur-sm md:p-6"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-modal-title"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[var(--ln-volt)] bg-[var(--ln-ink-surface)] text-[#f3f3ec]"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center border border-[#f3f3ec]/25 bg-[#0e0f0c]/85 text-[#f3f3ec] transition-colors hover:border-[var(--ln-volt)] hover:bg-[var(--ln-volt)] hover:text-[#0e0f0c]"
        >
          <X className="h-4 w-4" />
        </button>

        {entry.image && (
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--ln-line-on-dark)] bg-[#0e0f0c]">
            <img
              src={entry.image}
              alt={entry.imageAlt ?? entry.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3 pr-12 text-xs">
            <span className="font-mono-data text-[#b6b8af]">
              {entry.code} · {entry.category}
            </span>
            <span aria-hidden="true" className="text-[#f3f3ec]/25">
              ·
            </span>
            <span className="font-semibold uppercase tracking-[0.06em] text-[var(--ln-volt)]">
              {entry.status}
            </span>
          </div>

          <h3
            id="case-modal-title"
            className="font-display mt-3 text-4xl font-black uppercase leading-[0.94] text-[#f3f3ec] md:text-5xl"
          >
            {entry.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-[#b6b8af] md:text-[15px]">
            {entry.summary}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[var(--ln-line-on-dark)] pt-6 sm:grid-cols-2">
            <div>
              <h4 className="font-mono-data text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ln-volt)]">
                Problema
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#d5d7ce]">
                {entry.problem}
              </p>
            </div>
            <div>
              <h4 className="font-mono-data text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ln-volt)]">
                Solução
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#d5d7ce]">
                {entry.solution}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-[var(--ln-line-on-dark)] pt-6">
            <h4 className="font-mono-data text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ln-volt)]">
              O que estou praticando
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#d5d7ce]">
              {entry.practices.map((practice) => (
                <li key={practice} className="flex gap-3">
                  <span aria-hidden="true" className="text-[var(--ln-volt)]">
                    —
                  </span>
                  <span>{practice}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-[var(--ln-line-on-dark)] pt-6">
            <h4 className="font-mono-data text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ln-volt)]">
              Próximo passo
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#d5d7ce]">
              {entry.nextStep}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={entry.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 bg-[var(--ln-volt)] px-6 text-xs font-bold uppercase tracking-[0.08em] text-[#0e0f0c] transition-colors hover:bg-[#f3f3ec]"
            >
              <span>{entry.repoLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 items-center border border-[#f3f3ec]/25 px-6 text-xs font-bold uppercase tracking-[0.08em] text-[#f3f3ec] transition-colors hover:border-[var(--ln-volt)] hover:text-[var(--ln-volt)]"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
