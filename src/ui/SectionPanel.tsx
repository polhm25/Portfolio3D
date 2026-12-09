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
import { TechBadge } from './TechBadge';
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
        visible ? 'bg-slate-950/50 backdrop-blur-sm' : 'bg-slate-950/0'
      }`}
    >
      <article
        onClick={(event) => event.stopPropagation()}
        className={`relative flex h-[min(78vh,540px)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-2xl transition-all duration-200 ease-out ${
          visible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        <div className="h-1.5 w-full shrink-0" style={{ backgroundColor: rendered.color }} />

        {/* Fixed Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-5 py-4 sm:px-6">
          <div className="flex items-start gap-3.5">
            <div
              style={{ borderColor: `${rendered.color}55`, color: rendered.color }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-white shadow-xs"
            >
              <SectionIcon id={rendered.id} />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: rendered.color }}
                />
                {rendered.label}
              </span>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                {rendered.title}
              </h2>
              <p className="text-xs text-slate-500 sm:text-sm">{rendered.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar tarjeta de sección"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body (scrollbar hidden) */}
        <div className="no-scrollbar flex-1 space-y-4 overflow-y-auto px-5 py-4 text-sm leading-relaxed text-slate-600 sm:px-6 sm:py-5">
          <p>{rendered.description}</p>

          {rendered.highlights.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Aspectos clave
              </h3>
              <ul className="mt-2 space-y-1.5 text-slate-600">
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
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {rendered.techGroups.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {group.category}
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <TechBadge key={tech} name={tech} variant="light" />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Fixed Footer when links exist */}
        {rendered.links && rendered.links.length > 0 && (
          <div className="flex shrink-0 flex-wrap justify-end gap-2 border-t border-slate-200 bg-slate-50/70 px-5 py-3.5 sm:px-6">
            {rendered.links.map((link) => {
              const isMail = link.url.startsWith('mailto:');
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noreferrer'}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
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
      </article>
    </div>
  );
}
