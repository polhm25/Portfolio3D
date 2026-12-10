import {
  Compass,
  Cpu,
  ExternalLink,
  FolderGit2,
  Mail,
  Send,
  X,
} from 'lucide-react';
import type { PortfolioSection, SectionId } from '../data/sections';
import type { ThemeMode } from '../state/usePortfolioState';
import { TechBadge } from './TechBadge';
import { useAnimatedModal } from './useAnimatedModal';

interface SectionPanelProps {
  section: PortfolioSection | null;
  theme: ThemeMode;
  onClose: () => void;
}

function SectionIcon({ id }: { id: SectionId }) {
  switch (id) {
    case 'about':
      return <Compass className="h-4 w-4" />;
    case 'projects':
      return <FolderGit2 className="h-4 w-4" />;
    case 'tech':
      return <Cpu className="h-4 w-4" />;
    case 'contact':
      return <Send className="h-4 w-4" />;
  }
}

export function SectionPanel({ section, theme, onClose }: SectionPanelProps) {
  const { rendered, visible } = useAnimatedModal(section);

  if (!rendered) return null;

  const isNight = theme === 'night';
  const borderCol = isNight ? 'border-slate-800' : 'border-slate-200';
  const divideCol = isNight ? 'divide-slate-800' : 'divide-slate-200';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle de la sección ${rendered.label}`}
      onClick={onClose}
      className={`fixed inset-0 z-30 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm transition-opacity duration-300 ease-out ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <article
        onClick={(event) => event.stopPropagation()}
        className={`relative flex h-[min(78vh,540px)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl transition-[opacity,transform] duration-300 ease-out ${
          isNight
            ? 'border-slate-800 bg-slate-900 text-slate-200'
            : 'border-slate-200 bg-white text-slate-700'
        } ${visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-3 scale-[0.97] opacity-0'}`}
      >
        <div className="h-1 w-full shrink-0" style={{ backgroundColor: rendered.color }} />

        {/* Fixed Editorial Header */}
        <div
          className={`flex shrink-0 items-start justify-between gap-4 border-b px-6 py-5 ${
            isNight ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200 bg-slate-50/70'
          }`}
        >
          <div>
            <div className={`flex flex-wrap items-center gap-2.5 text-xs ${isNight ? 'text-slate-400' : 'text-slate-500'}`}>
              <span style={{ color: rendered.color }} className="inline-flex items-center">
                <SectionIcon id={rendered.id} />
              </span>
              <span className={`font-semibold uppercase tracking-widest ${isNight ? 'text-sky-400' : 'text-sky-700'}`}>
                {rendered.label}
              </span>
            </div>

            <h2 className={`font-display mt-2 text-2xl font-medium tracking-tight sm:text-3xl ${isNight ? 'text-white' : 'text-slate-950'}`}>
              {rendered.title}
            </h2>
            <p className={`mt-0.5 text-sm ${isNight ? 'text-slate-400' : 'text-slate-500'}`}>
              {rendered.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar tarjeta de sección"
            className={`rounded-lg border p-1.5 transition focus:outline-none focus:ring-2 focus:ring-sky-500 ${
              isNight
                ? 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Editorial Body */}
        <div className={`no-scrollbar flex-1 space-y-5 overflow-y-auto px-6 py-5 text-sm leading-relaxed ${isNight ? 'text-slate-300' : 'text-slate-700'}`}>
          <p className="text-base leading-relaxed">{rendered.description}</p>

          {rendered.highlights.length > 0 && (
            <ol className={`divide-y border-y ${divideCol} ${borderCol}`}>
              {rendered.highlights.map((item, idx) => (
                <li key={item} className="flex gap-4 py-3.5">
                  <span className={`font-display text-base font-medium ${isNight ? 'text-slate-500' : 'text-slate-400'}`}>
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed">{item}</p>
                </li>
              ))}
            </ol>
          )}

          {rendered.techGroups && rendered.techGroups.length > 0 && (
            <div className={`divide-y border-y ${divideCol} ${borderCol}`}>
              {rendered.techGroups.map((group) => (
                <div
                  key={group.category}
                  className="grid gap-2.5 py-4 sm:grid-cols-12 sm:items-center"
                >
                  <h3 className={`text-xs font-semibold uppercase tracking-wider sm:col-span-4 ${isNight ? 'text-slate-400' : 'text-slate-500'}`}>
                    {group.category}
                  </h3>
                  <ul className="flex flex-wrap gap-1.5 sm:col-span-8">
                    {group.items.map((tech) => (
                      <TechBadge key={tech} name={tech} variant={isNight ? 'dark' : 'light'} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Fixed Footer */}
        <div
          className={`flex shrink-0 flex-wrap items-center justify-between gap-2 border-t px-6 py-3.5 ${
            isNight ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200 bg-slate-50/70'
          }`}
        >
          <span className={`text-xs ${isNight ? 'text-slate-400' : 'text-slate-500'}`}>
            Esc para cerrar
          </span>
          {rendered.links && rendered.links.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {rendered.links.map((link) => {
                const isMail = link.url.startsWith('mailto:');
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noreferrer'}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                      isNight
                        ? 'bg-white text-slate-950 hover:bg-slate-200'
                        : 'bg-slate-950 text-white hover:bg-slate-800'
                    }`}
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
