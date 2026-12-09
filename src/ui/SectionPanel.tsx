import type { PortfolioSection } from '../data/sections';

interface SectionPanelProps {
  section: PortfolioSection | null;
  onClose: () => void;
}

export function SectionPanel({ section, onClose }: SectionPanelProps) {
  if (!section) return null;

  return (
    <aside
      aria-label={`Detalle de la sección ${section.label}`}
      className="fixed inset-x-3 bottom-3 z-20 max-h-[65vh] overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950/95 p-5 shadow-2xl backdrop-blur sm:inset-x-auto sm:bottom-4 sm:right-4 sm:top-28 sm:max-h-none sm:w-96"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span
            className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-slate-950"
            style={{ backgroundColor: section.color }}
          >
            {section.label}
          </span>
          <h2 className="mt-2 text-xl font-bold text-white">{section.title}</h2>
          <p className="text-sm text-slate-400">{section.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar panel de sección"
          className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-300 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
        >
          Cerrar (Esc)
        </button>
      </div>

      <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300">
        <p>{section.description}</p>

        {section.highlights.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Puntos clave
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-300">
              {section.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {section.techGroups && section.techGroups.length > 0 && (
          <div className="space-y-3">
            {section.techGroups.map((group) => (
              <div key={group.category}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {group.category}
                </h3>
                <ul className="mt-1.5 flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-900 px-2 py-0.5 text-xs text-slate-200"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {section.links && section.links.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {section.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.url.startsWith('mailto:') ? undefined : 'noreferrer'}
                className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
