/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArchitectureAndLab } from './components/ArchitectureAndLab';
import { CaseModal } from './components/CaseModal';
import { ContactFooter } from './components/ContactFooter';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NeuralCanvas } from './components/NeuralCanvas';
import { ProjectsSection } from './components/ProjectsSection';
import { MARQUEE_ITEMS, PROFILE, type CaseEntry } from './data/portfolio';

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [selectedCase, setSelectedCase] = useState<CaseEntry | null>(null);
  const [toast, setToast] = useState<{ message: string; isError?: boolean } | null>(null);

  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const progressRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const portraitColorRef = useRef<HTMLImageElement | null>(null);
  const portraitBwRef = useRef<HTMLImageElement | null>(null);
  const signatureRef = useRef<HTMLDivElement | null>(null);
  const signatureRevealRef = useRef<HTMLImageElement | null>(null);
  const scrollPctRef = useRef<HTMLSpanElement | null>(null);

  const showToast = useCallback((message: string, isError = false) => {
    setToast({ message, isError });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const handleOpenCase = useCallback((entry: CaseEntry, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedCase(entry);
  }, []);

  const handleCloseCase = useCallback(() => {
    setSelectedCase(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const input = document.createElement('textarea');
        input.value = PROFILE.email;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(input);
        if (!copied) throw new Error('Falha ao copiar');
      }
      showToast('E-mail copiado para a área de transferência.');
    } catch {
      showToast(`Copie manualmente: ${PROFILE.email}`, true);
    }
  }, [showToast]);

  const handlePrintCv = useCallback(() => {
    showToast('Preparando versão limpa para salvar em PDF.');
    window.setTimeout(() => window.print(), 220);
  }, [showToast]);

  // Motor único de scroll (progresso + crossfade cor->P&B do retrato + assinatura PNG com zoom in -> out)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      if (portraitColorRef.current) portraitColorRef.current.style.transform = 'scale(1)';
      if (portraitBwRef.current) {
        portraitBwRef.current.style.opacity = '0';
        portraitBwRef.current.style.transform = 'scale(1)';
      }
      if (signatureRef.current) {
        signatureRef.current.style.opacity = '1';
        signatureRef.current.style.transform = 'scale(1)';
      }
      if (signatureRevealRef.current) signatureRevealRef.current.style.clipPath = 'inset(0 0% 0 0)';
      return;
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      if (document.hidden) return;

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const globalProgress = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${globalProgress})`;
      }

      const hero = heroSectionRef.current;
      if (hero) {
        const heroTop = hero.offsetTop;
        const heroRange = Math.max(hero.offsetHeight - window.innerHeight, 1);
        const isMobile = window.innerWidth <= 900;
        const heroProgress = isMobile
          ? Math.min(Math.max(window.scrollY / Math.max(window.innerHeight * 0.75, 1), 0), 1)
          : Math.min(Math.max((window.scrollY - heroTop) / heroRange, 0), 1);

        const scale = 1.07 - heroProgress * 0.07;

        if (portraitColorRef.current) {
          portraitColorRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        }
        if (portraitBwRef.current) {
          portraitBwRef.current.style.opacity = heroProgress.toFixed(3);
          portraitBwRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        }
        const sigScale = 1.32 - heroProgress * 0.4;
        const sigOpacity = Math.min(Math.max(heroProgress / 0.08, 0), 1);
        const drawPct = Math.min(Math.max(heroProgress / 0.72, 0), 1);
        const rightInset = ((1 - drawPct) * 100).toFixed(2);

        if (signatureRef.current) {
          signatureRef.current.style.opacity = sigOpacity.toFixed(3);
          signatureRef.current.style.transform = `scale(${sigScale.toFixed(4)})`;
        }
        if (signatureRevealRef.current) {
          signatureRevealRef.current.style.clipPath = `inset(0 ${rightInset}% 0 0)`;
        }
        if (scrollPctRef.current) {
          scrollPctRef.current.textContent = `${String(Math.round(heroProgress * 100)).padStart(2, '0')}%`;
        }
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    document.addEventListener('visibilitychange', schedule);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, []);

  // Revelação de elementos + destaque da seção ativa no menu
  useEffect(() => {
    const revealEls = document.querySelectorAll('.ln-reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sectionIds = ['inicio', 'manifesto', 'projetos', 'arquitetura', 'laboratorio', 'contato'];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.5], rootMargin: '-15% 0px -45% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-[#f5f5f0]">
      <CustomCursor />
      <NeuralCanvas />

      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-[var(--ln-volt)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0a0a0a]"
      >
        Pular para o conteúdo
      </a>

      <Header activeSection={activeSection} progressRef={progressRef} />

      <main id="conteudo" className="relative z-10">
        <Hero
          sectionRef={heroSectionRef}
          portraitColorRef={portraitColorRef}
          portraitBwRef={portraitBwRef}
          signatureRef={signatureRef}
          signatureRevealRef={signatureRevealRef}
          scrollPctRef={scrollPctRef}
        />

        {/* Faixa editorial contínua */}
        <div
          aria-label={`Ferramentas em estudo: ${MARQUEE_ITEMS.join(', ')}`}
          className="no-print ln-marquee overflow-hidden border-y border-[#0a0a0a]/20 bg-[var(--ln-volt)] py-3.5 text-[#0a0a0a] select-none"
        >
          <div className="ln-marquee-track">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 ? true : undefined}
                className="flex shrink-0 items-center gap-8 pr-8 font-display text-2xl font-black uppercase tracking-[0.04em] md:text-3xl"
              >
                {MARQUEE_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="flex items-center gap-8">
                    <span>{item}</span>
                    <span aria-hidden="true" className="opacity-45">
                      ·
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 01. Manifesto (Escuro translúcido sobre o background animado) */}
        <section
          id="manifesto"
          className="bg-[#0a0a0a]/78 py-20 text-[#f5f5f0] md:py-28"
        >
          <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
            <p className="ln-reveal font-mono-data text-xs font-medium uppercase tracking-[0.12em] text-[var(--ln-volt)]">
              01. Manifesto e transição em curso
            </p>

            <p className="ln-reveal font-display mt-5 max-w-[26ch] text-[clamp(2.4rem,5.8vw,4.9rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.005em] text-[#f5f5f0]">
              Não é sobre prometer domínio avançado. É sobre construir na prática —
              tela por tela no{' '}
              <span className="text-[var(--ln-volt)]">Power Apps</span>, fluxo
              por fluxo no{' '}
              <span className="text-[var(--ln-volt)]">Power Automate</span> e dado
              estruturado no SharePoint e no Salesforce.
            </p>

            <div className="ln-reveal mt-12 grid grid-cols-1 items-end gap-8 border-t border-[#f5f5f0]/14 pt-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
              <p className="max-w-[60ch] text-base leading-relaxed text-[#b6b8af]">
                Sou <strong className="font-semibold text-[#f5f5f0]">Fernando Silva</strong>.
                Este portfólio documenta de forma transparente meus estudos atuais, protótipos e
                aprendizados em Microsoft Power Platform, somados às trilhas práticas de{' '}
                <strong className="font-semibold text-[#f5f5f0]">Salesforce</strong> (CRM,
                objetos, regras de validação e Flow).
              </p>

              <div className="space-y-1 text-sm text-[#a8a8a0] md:text-right">
                <p className="font-mono-data text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ln-volt)]">
                  Foco atual
                </p>
                <p>Em formação · Trilha Disruptivos</p>
                <p>PL-900 · Salesforce Trailhead</p>
              </div>
            </div>
          </div>
        </section>

        <ProjectsSection onOpenCase={handleOpenCase} />

        <ArchitectureAndLab onOpenCase={handleOpenCase} />

        <ContactFooter onCopyEmail={handleCopyEmail} onPrintCv={handlePrintCv} />
      </main>

      <CaseModal entry={selectedCase} onClose={handleCloseCase} />

      {/* Toast acessível */}
      <div
        role="status"
        aria-live="polite"
        className={`no-print fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 px-5 py-3 text-xs font-bold uppercase tracking-[0.06em] transition-all duration-200 ${
          toast
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        } ${
          toast?.isError
            ? 'bg-[#e63946] text-white'
            : 'border border-[var(--ln-volt)] bg-[#0e0f0c] text-[var(--ln-volt)]'
        }`}
      >
        {toast?.message}
      </div>
    </div>
  );
}
