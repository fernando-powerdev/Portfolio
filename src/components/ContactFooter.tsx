import { ArrowUpRight, Copy, Printer } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactFooterProps {
  onCopyEmail: () => void;
  onPrintCv: () => void;
}

export function ContactFooter({ onCopyEmail, onPrintCv }: ContactFooterProps) {
  const year = new Date().getFullYear();

  return (
    <>
      <section
        id="contato"
        className="border-b border-[#f5f5f0]/12 bg-[#0a0a0a]/82 py-20 text-[#f5f5f0] md:py-28"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
          <div className="ln-reveal mb-12 max-w-3xl">
            <p className="font-mono-data text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ln-volt)]">
              05. Contato e redes
            </p>
            <h2 className="font-display mt-3 text-[clamp(3.2rem,8.5vw,7rem)] font-black uppercase leading-[0.88] text-[#f5f5f0]">
              Vamos <span className="text-[var(--ln-volt)]">conectar</span>?
            </h2>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#b6b8af]">
              Aberto a trocas de estudo, feedback sobre os projetos em andamento, networking e
              oportunidades iniciais em Power Platform e Salesforce.
            </p>
          </div>

          <div className="no-print grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-8 border border-[#f5f5f0]/20 bg-[#121212]/90 p-6 text-[#f5f5f0] transition-all duration-150 hover:-translate-y-1 hover:border-[var(--ln-volt)] hover:bg-[var(--ln-volt)] hover:text-[#0a0a0a]"
            >
              <span className="text-xs text-[#a8a8a0] transition-colors group-hover:text-[#0a0a0a]/75">
                Repositórios e código
              </span>
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-4xl font-extrabold uppercase leading-none">
                  GitHub
                </span>
                <ArrowUpRight className="h-5 w-5 text-[var(--ln-volt)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a0a0a]" />
              </div>
              <span className="font-mono-data truncate text-xs text-[#b6b8af] transition-colors group-hover:text-[#0a0a0a]/80">
                {PROFILE.githubLabel}
              </span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-8 border border-[#f5f5f0]/20 bg-[#121212]/90 p-6 text-[#f5f5f0] transition-all duration-150 hover:-translate-y-1 hover:border-[var(--ln-volt)] hover:bg-[var(--ln-volt)] hover:text-[#0a0a0a]"
            >
              <span className="text-xs text-[#a8a8a0] transition-colors group-hover:text-[#0a0a0a]/75">
                Rede profissional
              </span>
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-4xl font-extrabold uppercase leading-none">
                  LinkedIn
                </span>
                <ArrowUpRight className="h-5 w-5 text-[var(--ln-volt)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a0a0a]" />
              </div>
              <span className="font-mono-data truncate text-xs text-[#b6b8af] transition-colors group-hover:text-[#0a0a0a]/80">
                {PROFILE.linkedinLabel}
              </span>
            </a>

            <a
              href={PROFILE.trailheadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-8 border border-[#f5f5f0]/20 bg-[#121212]/90 p-6 text-[#f5f5f0] transition-all duration-150 hover:-translate-y-1 hover:border-[var(--ln-volt)] hover:bg-[var(--ln-volt)] hover:text-[#0a0a0a]"
            >
              <span className="text-xs text-[#a8a8a0] transition-colors group-hover:text-[#0a0a0a]/75">
                Trilhas e badges Salesforce
              </span>
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-4xl font-extrabold uppercase leading-none">
                  Trailhead
                </span>
                <ArrowUpRight className="h-5 w-5 text-[var(--ln-volt)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a0a0a]" />
              </div>
              <span className="font-mono-data truncate text-xs text-[#b6b8af] transition-colors group-hover:text-[#0a0a0a]/80">
                {PROFILE.trailheadLabel}
              </span>
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="group flex flex-col justify-between gap-8 border border-[#f5f5f0]/20 bg-[#121212]/90 p-6 text-left text-[#f5f5f0] transition-all duration-150 hover:-translate-y-1 hover:border-[var(--ln-volt)] hover:bg-[var(--ln-volt)] hover:text-[#0a0a0a] sm:col-span-2"
            >
              <span className="text-xs text-[#a8a8a0] transition-colors group-hover:text-[#0a0a0a]/75">
                Mensagem direta
              </span>
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-4xl font-extrabold uppercase leading-none">
                  Copiar e-mail
                </span>
                <Copy className="h-5 w-5 text-[var(--ln-volt)] transition-colors group-hover:text-[#0a0a0a]" />
              </div>
              <span className="font-mono-data truncate text-xs text-[#b6b8af] transition-colors group-hover:text-[#0a0a0a]/80">
                {PROFILE.email}
              </span>
            </button>

            <button
              type="button"
              onClick={onPrintCv}
              className="group flex flex-col justify-between gap-8 border border-[#f5f5f0]/20 bg-[#121212]/90 p-6 text-left text-[#f5f5f0] transition-all duration-150 hover:-translate-y-1 hover:border-[var(--ln-volt)] hover:bg-[var(--ln-volt)] hover:text-[#0a0a0a]"
            >
              <span className="text-xs text-[#a8a8a0] transition-colors group-hover:text-[#0a0a0a]/75">
                Resumo imprimível
              </span>
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-4xl font-extrabold uppercase leading-none">
                  Salvar CV
                </span>
                <Printer className="h-5 w-5 text-[var(--ln-volt)] transition-colors group-hover:text-[#0a0a0a]" />
              </div>
              <span className="font-mono-data text-xs text-[#b6b8af] transition-colors group-hover:text-[#0a0a0a]/80">
                Gerar PDF limpo pelo navegador
              </span>
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-[#0a0a0a]/92 py-8 text-[#a8a8a0]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center md:px-10">
          <div className="flex items-center gap-2.5">
            <span className="font-display inline-flex h-6 items-center justify-center bg-[var(--ln-volt)] px-1.5 text-sm font-black leading-none text-[#0a0a0a]">
              {PROFILE.monogram}
            </span>
            <span
              aria-hidden="true"
              className="font-mono-data text-xs font-medium text-[#6e6e68]"
            >
              //
            </span>
            <strong className="font-display text-xl font-extrabold uppercase tracking-[0.05em] text-[#f5f5f0]">
              {PROFILE.name}
            </strong>
            <span className="ml-1.5 font-mono-data text-xs">© {year}</span>
          </div>

          <div className="flex items-center gap-6 text-xs">
            <span>Power Platform &amp; Salesforce</span>
            <a
              href="#inicio"
              className="no-print font-semibold text-[var(--ln-volt)] transition-opacity hover:opacity-75"
            >
              Voltar ao topo ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
