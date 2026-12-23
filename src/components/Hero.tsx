import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { PROFILE, TIMELINE } from '../data/portfolio';

interface HeroProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  portraitColorRef: React.RefObject<HTMLImageElement | null>;
  portraitBwRef: React.RefObject<HTMLImageElement | null>;
  signatureRef: React.RefObject<HTMLDivElement | null>;
  signatureRevealRef: React.RefObject<HTMLImageElement | null>;
  scrollPctRef: React.RefObject<HTMLSpanElement | null>;
}

export function Hero({
  sectionRef,
  portraitColorRef,
  portraitBwRef,
  signatureRef,
  signatureRevealRef,
  scrollPctRef,
}: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="print-only-block relative min-h-[168vh] bg-transparent text-[#f5f5f0] max-[900px]:min-h-0"
    >
      <div className="print-only-block sticky top-0 flex min-h-screen flex-col justify-between overflow-hidden pt-16 max-[900px]:static max-[900px]:min-h-0">
        {/* Grade sutil sobre o canvas neural animado */}
        <div
          aria-hidden="true"
          className="no-print pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(245,245,240,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,245,240,0.035) 1px, transparent 1px)',
            backgroundSize: '84px 84px',
            maskImage: 'radial-gradient(ellipse 85% 75% at 50% 50%, #000 32%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 75% at 50% 50%, #000 32%, transparent 100%)',
          }}
        />

        {/* Área principal split: Retrato à esquerda + Tipografia monumental à direita */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-6 py-10 md:px-10 md:py-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(300px,380px)_minmax(0,1fr)] lg:gap-16">
            {/* Coluna esquerda: Retrato real com crossfade Color -> P&B no scroll */}
            <div className="no-print relative mx-auto w-full max-w-[360px] lg:mx-0">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#f5f5f0]/20 bg-[#0d0d0d] shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
                {!imgFailed ? (
                  <>
                    <img
                      ref={portraitColorRef}
                      src={PROFILE.portraitUrl}
                      alt="Retrato de Fernando Silva"
                      width={640}
                      height={640}
                      decoding="async"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-[center_28%] will-change-transform"
                      style={{ transform: 'scale(1.07)' }}
                    />
                    <img
                      ref={portraitBwRef}
                      src={PROFILE.portraitUrl}
                      alt=""
                      aria-hidden="true"
                      width={640}
                      height={640}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_28%] grayscale contrast-[1.24] brightness-[0.94] will-change-[opacity,transform]"
                      style={{ opacity: 0, transform: 'scale(1.07)' }}
                    />
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#121212] p-8 text-center">
                    <div className="font-display flex h-24 w-24 items-center justify-center border border-[var(--ln-volt)]/60 text-5xl font-extrabold text-[var(--ln-volt)]">
                      {PROFILE.monogram}
                    </div>
                    <p className="max-w-[24ch] text-sm text-[#a8a8a0]">
                      Power Apps, Automate, SharePoint e Salesforce.
                    </p>
                  </div>
                )}

                {/* Scrim medido para preservar o rosto e dar contraste ao rodapé */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/20 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="font-display text-2xl font-extrabold uppercase leading-none tracking-[0.03em] text-[#f5f5f0]">
                      {PROFILE.name}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#d5d7ce]">
                      {PROFILE.role}
                    </p>
                  </div>
                  <span className="font-mono-data text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--ln-volt)]">
                    BR
                  </span>
                </div>
              </div>

              {/* Assinatura em imagem (F. Silva) sobrepondo a foto e extrapolando as bordas com zoom in -> zoom out e revelação progressiva */}
              <div
                ref={signatureRef}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 bottom-[-10%] z-30 origin-center will-change-[transform,opacity] sm:-inset-x-12 sm:bottom-[-11%] lg:-inset-x-16 lg:bottom-[-12%]"
                style={{ transform: 'scale(1.32)', opacity: 0 }}
              >
                <div className="relative w-full">
                  <img
                    src={PROFILE.signatureUrl}
                    alt=""
                    aria-hidden="true"
                    width={1152}
                    height={863}
                    decoding="async"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="block h-auto w-full select-none opacity-[0.16]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{ filter: 'drop-shadow(0 0 14px rgba(210, 255, 0, 0.45))' }}
                  >
                    <img
                      ref={signatureRevealRef}
                      src={PROFILE.signatureUrl}
                      alt=""
                      aria-hidden="true"
                      width={1152}
                      height={863}
                      decoding="async"
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className="block h-auto w-full select-none will-change-[clip-path]"
                      style={{ clipPath: 'inset(0 100% 0 0)' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Coluna direita: Tipografia condensada escura, proposta e ações */}
            <div className="flex flex-col gap-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ln-volt)]">
                Portfólio de estudos · Power Platform &amp; Salesforce
              </p>

              <h1 className="font-display text-[clamp(3.6rem,8.4vw,7.4rem)] font-black uppercase leading-[0.88] tracking-[-0.01em] text-[#f5f5f0]">
                Construindo automação e apps na{' '}
                <span className="text-[var(--ln-volt)]">prática</span>.
              </h1>

              <p className="max-w-[56ch] text-base leading-relaxed text-[#b6b8af] md:text-lg">
                Sou <strong className="font-semibold text-[#f5f5f0]">Fernando Silva</strong>.
                Este portfólio reúne com transparência meus protótipos em{' '}
                <strong className="font-semibold text-[#f5f5f0]">Power Apps</strong>, fluxos no{' '}
                <strong className="font-semibold text-[#f5f5f0]">Power Automate</strong>, listas no{' '}
                <strong className="font-semibold text-[#f5f5f0]">SharePoint</strong> e trilhas práticas
                em <strong className="font-semibold text-[#f5f5f0]">Salesforce</strong>.
              </p>

              <div className="no-print flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#projetos"
                  className="inline-flex h-12 items-center gap-2.5 whitespace-nowrap bg-[var(--ln-volt)] px-7 text-xs font-bold uppercase tracking-[0.09em] text-[#0a0a0a] transition-colors duration-150 hover:bg-[#f5f5f0]"
                >
                  <span>Ver projetos</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#manifesto"
                  className="inline-flex h-12 items-center whitespace-nowrap border border-[#f5f5f0]/30 px-7 text-xs font-bold uppercase tracking-[0.09em] text-[#f5f5f0] transition-colors duration-150 hover:border-[var(--ln-volt)] hover:text-[var(--ln-volt)]"
                >
                  Ler manifesto
                </a>
              </div>

              <div className="no-print flex flex-wrap items-center justify-between gap-4 border-t border-[#f5f5f0]/14 pt-5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#b6b8af]">
                  <span>PL-900 em andamento</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={PROFILE.trailheadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#f5f5f0] underline decoration-[var(--ln-volt)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--ln-volt)]"
                  >
                    <span>Trailhead Salesforce</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div
                  aria-hidden="true"
                  className="hidden items-center gap-2.5 font-mono-data text-xs text-[#b6b8af] lg:inline-flex"
                >
                  <span className="h-[1.5px] w-7 bg-[var(--ln-volt)]" />
                  <span>Role para explorar</span>
                  <span ref={scrollPctRef} className="min-w-[3.2ch] font-semibold text-[var(--ln-volt)]">
                    00%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Faixa de trajetória escura translúcida em largura total */}
        <div className="relative z-10 border-t border-[#f5f5f0]/12 bg-[#0a0a0a]/78 backdrop-blur-sm">
          <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 divide-y divide-[#f5f5f0]/12 px-6 sm:grid-cols-2 sm:divide-y-0 md:px-10 lg:grid-cols-4 lg:divide-x">
            {TIMELINE.map((item, idx) => (
              <div
                key={item.title}
                className={`py-5 lg:py-6 ${idx > 0 ? 'lg:pl-6' : ''} ${idx < TIMELINE.length - 1 ? 'lg:pr-6' : ''}`}
              >
                <p className="font-mono-data text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ln-volt)]">
                  0{idx + 1} · {item.period}
                </p>
                <p className="font-display mt-1 text-2xl font-bold uppercase tracking-[0.02em] text-[#f5f5f0]">
                  {item.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#a8a8a0]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
