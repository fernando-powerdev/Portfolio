import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import {
  FILTER_OPTIONS,
  PROJECTS,
  type CaseEntry,
  type ToolFilter,
} from '../data/portfolio';

interface ProjectsSectionProps {
  onOpenCase: (entry: CaseEntry, trigger: HTMLButtonElement) => void;
}

export function ProjectsSection({ onOpenCase }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ToolFilter>('todos');

  const filtered =
    filter === 'todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.toolKeys?.includes(filter));

  return (
    <section
      id="projetos"
      className="relative border-y border-[#f5f5f0]/10 bg-[#121212]/82 py-20 text-[#f5f5f0] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        {/* Cabeçalho + filtros funcionais */}
        <div className="ln-reveal flex flex-col justify-between gap-8 border-b border-[var(--ln-line-on-dark)] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-data text-xs font-medium uppercase tracking-[0.12em] text-[var(--ln-volt)]">
              02. Projetos e protótipos
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.8rem,6vw,5rem)] font-black uppercase leading-[0.92] tracking-[0.01em] text-[#f3f3ec]">
              Na prática
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <div
              role="group"
              aria-label="Filtrar projetos por ferramenta"
              className="no-print flex flex-wrap gap-1.5"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = filter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(option.id)}
                    className={`h-10 shrink-0 whitespace-nowrap border px-4 text-xs font-semibold uppercase tracking-[0.06em] transition-colors duration-150 ${
                      isActive
                        ? 'border-[var(--ln-volt)] bg-[var(--ln-volt)] text-[#0e0f0c]'
                        : 'border-[#f3f3ec]/20 bg-transparent text-[#b6b8af] hover:border-[#f3f3ec]/55 hover:text-[#f3f3ec]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            <p
              aria-live="polite"
              className="no-print font-mono-data text-xs text-[#b6b8af]"
            >
              {filtered.length} de {PROJECTS.length} projetos exibidos
            </p>
          </div>
        </div>

        {/* Galeria escura 2 colunas (sem buracos ao filtrar) */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={(event) => onOpenCase(project, event.currentTarget)}
              aria-label={`Abrir ficha de ${project.title}`}
              className="print-border group flex flex-col overflow-hidden border border-[var(--ln-line-on-dark)] bg-[var(--ln-ink-surface)] text-left transition-all duration-200 hover:-translate-y-1 hover:border-[var(--ln-volt)]"
            >
              <div className="no-print relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--ln-line-on-dark)] bg-[#11120e]">
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? project.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0f0c]/55 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono-data text-[#b6b8af]">
                    {project.code} · {project.category}
                  </span>
                  <span
                    className={`font-semibold uppercase tracking-[0.06em] ${
                      project.status === 'Em desenvolvimento'
                        ? 'text-[var(--ln-volt)]'
                        : 'text-[#f3f3ec]'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-extrabold uppercase leading-[0.98] tracking-[0.015em] text-[#f3f3ec] md:text-4xl">
                  {project.title}
                </h3>

                <p className="flex-1 text-sm leading-relaxed text-[#b6b8af] md:text-[15px]">
                  {project.summary}
                </p>

                <div className="mt-3 flex items-center justify-between gap-4 border-t border-[var(--ln-line-on-dark)] pt-4">
                  <span className="text-xs font-medium text-[#d5d7ce]">
                    {project.tools.join(' · ')}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold uppercase tracking-[0.06em] text-[var(--ln-volt)] transition-transform duration-150 group-hover:translate-x-1"
                  >
                    Ver ficha
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
