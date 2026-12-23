import { ArrowUpRight } from 'lucide-react';
import { LAB_ENTRIES, type CaseEntry } from '../data/portfolio';

interface ArchitectureAndLabProps {
  onOpenCase: (entry: CaseEntry, trigger: HTMLButtonElement) => void;
}

export function ArchitectureAndLab({ onOpenCase }: ArchitectureAndLabProps) {
  return (
    <>
      {/* 03. Duas Frentes — Tema escuro translúcido */}
      <section
        id="arquitetura"
        className="border-b border-[#f5f5f0]/10 bg-[#0a0a0a]/78 py-20 text-[#f5f5f0] md:py-28"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
          <div className="ln-reveal mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-data text-xs font-medium uppercase tracking-[0.12em] text-[var(--ln-volt)]">
                03. Arquitetura do processo
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.8rem,6vw,5rem)] font-black uppercase leading-[0.92] text-[#f5f5f0]">
                Duas frentes, <span className="text-[var(--ln-volt)]">um sistema</span>
              </h2>
            </div>
            <p className="max-w-[40ch] text-sm leading-relaxed text-[#a8a8a0]">
              Todo aplicativo bem resolvido equilibra a experiência de quem usa na tela com a
              estrutura silenciosa de dados e fluxos por trás.
            </p>
          </div>

          <div className="ln-reveal grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Painel Esquerdo: Interface & UX */}
            <article className="print-border flex flex-col justify-between gap-8 border border-[#f5f5f0]/16 bg-[#11120f]/90 p-8 text-[#f5f5f0] transition-colors hover:border-[var(--ln-volt)] md:p-10">
              <div>
                <p className="font-mono-data text-xs uppercase tracking-[0.1em] text-[var(--ln-volt)]">
                  Frente A · Na tela
                </p>
                <h3 className="font-display mt-3 text-5xl font-black uppercase leading-[0.92] md:text-6xl">
                  Telas e UX
                  <br />
                  <span className="text-[var(--ln-volt)]">Power Apps</span>
                </h3>
              </div>

              <svg
                viewBox="0 0 420 120"
                fill="none"
                aria-hidden="true"
                className="no-print h-28 w-full"
              >
                <rect x="2" y="10" width="120" height="100" stroke="#f5f5f0" strokeOpacity="0.22" />
                <rect x="14" y="24" width="60" height="8" fill="#d2ff00" />
                <rect x="14" y="42" width="94" height="6" fill="#f5f5f0" fillOpacity="0.28" />
                <rect x="14" y="56" width="76" height="6" fill="#f5f5f0" fillOpacity="0.28" />
                <rect x="14" y="76" width="94" height="22" stroke="#d2ff00" strokeOpacity="0.65" />
                <line x1="122" y1="60" x2="152" y2="60" stroke="#d2ff00" strokeWidth="1.5" />
                <rect x="152" y="10" width="266" height="100" stroke="#f5f5f0" strokeOpacity="0.22" />
                <rect x="170" y="64" width="26" height="32" fill="#d2ff00" fillOpacity="0.4" />
                <rect x="208" y="46" width="26" height="50" fill="#d2ff00" fillOpacity="0.65" />
                <rect x="246" y="30" width="26" height="66" fill="#d2ff00" />
                <rect x="284" y="54" width="26" height="42" fill="#d2ff00" fillOpacity="0.5" />
                <rect x="322" y="38" width="26" height="58" fill="#f5f5f0" fillOpacity="0.85" />
                <rect x="360" y="24" width="26" height="72" fill="#d2ff00" />
              </svg>

              <div className="space-y-4">
                <p className="max-w-[52ch] text-sm leading-relaxed text-[#b6b8af] md:text-[15px]">
                  Interfaces diretas para quem opera o processo todos os dias: formulários claros,
                  validações simples, feedback imediato e lógica de interação em Power Fx.
                </p>
                <p className="border-t border-[#f5f5f0]/14 pt-4 text-xs font-medium text-[#f5f5f0]">
                  Power Apps · Power Fx · Usabilidade
                </p>
              </div>
            </article>

            {/* Painel Direito: Dados & Fluxos */}
            <article className="print-border flex flex-col justify-between gap-8 border border-[#f5f5f0]/16 bg-[#181915]/90 p-8 text-[#f5f5f0] transition-colors hover:border-[var(--ln-volt)] md:p-10">
              <div>
                <p className="font-mono-data text-xs font-semibold uppercase tracking-[0.1em] text-[#38bdf8]">
                  Frente B · Nos bastidores
                </p>
                <h3 className="font-display mt-3 text-5xl font-black uppercase leading-[0.92] md:text-6xl">
                  Dados e fluxos
                  <br />
                  <span className="text-[var(--ln-volt)]">SharePoint + Salesforce</span>
                </h3>
              </div>

              <svg
                viewBox="0 0 420 120"
                fill="none"
                aria-hidden="true"
                className="no-print h-28 w-full"
              >
                <circle cx="44" cy="60" r="24" stroke="#38bdf8" strokeWidth="2" />
                <circle cx="44" cy="60" r="6" fill="#38bdf8" />
                <path d="M68 60 H164" stroke="#f5f5f0" strokeOpacity="0.45" strokeWidth="2" />
                <polygon points="164,54 176,60 164,66" fill="#d2ff00" />
                <rect x="180" y="34" width="66" height="52" stroke="#d2ff00" strokeWidth="2" fill="#0a0a0a" />
                <line x1="196" y1="54" x2="230" y2="54" stroke="#d2ff00" strokeWidth="2" />
                <line x1="196" y1="66" x2="220" y2="66" stroke="#38bdf8" strokeWidth="2" />
                <path d="M246 60 H336" stroke="#f5f5f0" strokeOpacity="0.45" strokeWidth="2" />
                <polygon points="336,54 348,60 336,66" fill="#d2ff00" />
                <circle cx="376" cy="60" r="24" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="5 4" />
                <circle cx="376" cy="60" r="10" fill="#d2ff00" />
              </svg>

              <div className="space-y-4">
                <p className="max-w-[52ch] text-sm leading-relaxed text-[#b6b8af] md:text-[15px]">
                  Estrutura que sustenta o aplicativo sem tarefas manuais: listas bem modeladas no
                  SharePoint, gatilhos no Power Automate e objetos/regras no Salesforce Flow.
                </p>
                <p className="border-t border-[#f5f5f0]/14 pt-4 text-xs font-medium text-[#f5f5f0]">
                  SharePoint · Power Automate · Salesforce
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 04. Laboratório — Índice editorial interativo em linhas */}
      <section
        id="laboratorio"
        className="border-b border-[#f5f5f0]/10 bg-[#121212]/82 py-20 text-[#f5f5f0] md:py-28"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
          <div className="ln-reveal mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-data text-xs font-medium uppercase tracking-[0.12em] text-[var(--ln-volt)]">
                04. Laboratório e artefatos de estudo
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.8rem,6vw,5rem)] font-black uppercase leading-[0.92] text-[#f5f5f0]">
                Notas, <span className="text-[var(--ln-volt)]">Cubo OLAP</span> e fórmulas
              </h2>
            </div>
            <p className="max-w-[40ch] text-sm leading-relaxed text-[#a8a8a0]">
              Clique em qualquer frente abaixo para abrir os detalhes de como organizo minha rotina
              de aprendizado.
            </p>
          </div>

          <div className="border-t border-[#f5f5f0]/14">
            {LAB_ENTRIES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={(event) => onOpenCase(item, event.currentTarget)}
                className="group grid w-full grid-cols-1 items-center gap-4 border-b border-[#f5f5f0]/14 py-7 text-left transition-colors duration-150 hover:bg-[#1a1c17]/90 md:grid-cols-[64px_minmax(0,1.2fr)_minmax(0,1.6fr)_auto] md:gap-8 md:px-5"
              >
                <span className="font-mono-data text-sm font-semibold text-[var(--ln-volt)]">
                  {item.code}
                </span>

                <div>
                  <h3 className="font-display text-3xl font-extrabold uppercase leading-none tracking-[0.015em] text-[#f5f5f0] transition-colors group-hover:text-[var(--ln-volt)] md:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-mono-data text-[11px] uppercase tracking-[0.06em] text-[#a8a8a0]">
                    {item.category}
                  </p>
                </div>

                <p className="max-w-[54ch] text-sm leading-relaxed text-[#b6b8af]">
                  {item.summary}
                </p>

                <span
                  aria-hidden="true"
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-bold uppercase tracking-[0.08em] text-[#f5f5f0] transition-all duration-150 group-hover:translate-x-1 group-hover:text-[var(--ln-volt)]"
                >
                  <span>Abrir</span>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
