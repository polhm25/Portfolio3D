import {
  CheckCircle2,
  Compass,
  Cpu,
  ExternalLink,
  FolderGit2,
  Mail,
  Send,
  X,
} from 'lucide-react';
import type { PortfolioSection, SectionId } from '../data/sections';
import { useAnimatedModal } from './useAnimatedModal';

interface SectionPanelProps {
  section: PortfolioSection | null;
  onClose: () => void;
}

function SectionIcon({ id }: { id: SectionId }) {
  switch (id) {
    case 'about':
      return <Compass className="h-5 w-5" />;
    case 'projects':
      return <FolderGit2 className="h-5 w-5" />;
    case 'tech':
      return <Cpu className="h-5 w-5" />;
    case 'contact':
      return <Send className="h-5 w-5" />;
  }
}

export function SectionPanel({ section, onClose }: SectionPanelProps) {
  const { rendered, visible } = useAnimatedModal(section);

  if (!rendered) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle de la sección ${rendered.label}`}
      onClick={onClose}
      className={`fixed inset-0 z-30 flex items-center justify-center p-4 transition-colors duration-200 ${
        visible ? 'bg-slate-950/60 backdrop-blur-sm' : 'bg-slate-950/0'
      }`}
    >
      <article
        onClick={(event) => event.stopPropagation()}
        className={`relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 text-slate-100 shadow-2xl transition-all duration-200 ease-out ${
          visible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        <div className="h-1 w-full" style={{ backgroundColor: rendered.color }} />

        <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-slate-950/50 px-6 py-5">
          <div className="flex items-start gap-3.5">
            <div
              style={{ borderColor: `${rendered.color}40`, color: rendered.color }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-slate-900"
            >
              <SectionIcon id={rendered.id} />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium text-slate-200">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: rendered.color }}
                />
                {rendered.label}
              </span>
              <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-white">
                {rendered.title}
              </h2>
              <p className="text-sm text-slate-400">{rendered.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar tarjeta de sección"
            className="rounded-lg border border-slate-700/80 bg-slate-800/60 p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5 text-sm leading-relaxed text-slate-300">
          <p>{rendered.description}</p>

          {rendered.highlights.length > 0 && (
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Aspectos clave
              </h3>
              <ul className="mt-2 space-y-1.5 text-slate-300">
                {rendered.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      style={{ backgroundColor: rendered.color }}
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {rendered.techGroups && rendered.techGroups.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {rendered.techGroups.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {group.category}
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-0.5 text-xs text-slate-200"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {rendered.links && rendered.links.length > 0 && (
            <div className="flex flex-wrap justify-end gap-2 border-t border-slate-800 pt-4">
              {rendered.links.map((link) => {
                const isMail = link.url.startsWith('mailto:');
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noreferrer'}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600 bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-sky-400"
                  >
                    {link.label}
                    {isMail ? (
                      <Mail className="h-3.5 w-3.5" />
                    ) : (
                      <ExternalLink className="h-3.5 w-3.5" />
                    )}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
