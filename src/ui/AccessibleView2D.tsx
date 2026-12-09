import { PROFILE, type Project } from '../data/projects';
import type { PortfolioSection } from '../data/sections';

interface AccessibleView2DProps {
  projects: Project[];
  sections: PortfolioSection[];
  selectedProjectId: string | null;
  webGLSupported: boolean;
  onSelectProject: (id: string | null) => void;
}

export function AccessibleView2D({
  projects,
  sections,
  selectedProjectId,
  webGLSupported,
  onSelectProject,
}: AccessibleView2DProps) {
  const about = sections.find((s) => s.id === 'about');
  const tech = sections.find((s) => s.id === 'tech');
  const contact = sections.find((s) => s.id === 'contact');

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 pb-16 pt-36 sm:pt-32">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-lg font-semibold text-white">Vista 2D accesible</h2>
        <p className="mt-1 text-sm text-slate-300">
          {webGLSupported
            ? 'Modo lectura con la misma fuente de datos que el archipiélago 3D. Puedes volver a la escena 3D cuando quieras desde la barra superior.'
            : 'WebGL no está disponible en este dispositivo, así que se ha activado automáticamente la Vista 2D completa.'}
        </p>
      </section>

      {about && (
        <section aria-label="Sobre mí" className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
          <span
            className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-slate-950"
            style={{ backgroundColor: about.color }}
          >
            {about.label}
          </span>
          <h3 className="mt-2 text-xl font-bold text-white">{about.title}</h3>
          <p className="text-sm text-slate-400">{about.subtitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{about.description}</p>
          <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-slate-300">
            {about.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      <section aria-label="Listado de proyectos">
        <h3 className="mb-3 text-lg font-semibold text-white">Proyectos</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => {
            const isSelected = project.id === selectedProjectId;
            return (
              <article
                key={project.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                  isSelected
                    ? 'border-sky-400 bg-slate-900'
                    : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-slate-950"
                      style={{ backgroundColor: project.color }}
                    >
                      {project.status}
                    </span>
                    <span className="text-xs text-slate-400">{project.year}</span>
                  </div>
                  <h4 className="mt-3 text-lg font-bold text-white">{project.title}</h4>
                  <p className="text-sm text-slate-400">{project.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>
                  <p className="mt-2 text-xs text-slate-400">
                    <strong className="text-slate-300">Problema resuelto:</strong> {project.problemSolved}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((techItem) => (
                      <li
                        key={techItem}
                        className="rounded-md border border-slate-800 bg-slate-950 px-2 py-0.5 text-xs text-slate-300"
                      >
                        {techItem}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(isSelected ? null : project.id)}
                    className="text-xs font-semibold text-sky-400 hover:underline focus:outline-none focus:ring-2 focus:ring-sky-400"
                  >
                    {isSelected ? 'Ocultar ficha lateral' : 'Abrir ficha lateral'}
                  </button>
                  <div className="flex gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-medium text-slate-300 hover:text-white"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {tech && tech.techGroups && (
        <section aria-label="Tecnologías" className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
          <span
            className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-slate-950"
            style={{ backgroundColor: tech.color }}
          >
            {tech.label}
          </span>
          <h3 className="mt-2 text-xl font-bold text-white">{tech.title}</h3>
          <p className="mt-1 text-sm text-slate-300">{tech.description}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {tech.techGroups.map((group) => (
              <div key={group.category} className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {group.category}
                </h4>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-slate-800 bg-slate-900 px-2 py-0.5 text-xs text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {contact && (
        <section aria-label="Contacto" className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
          <span
            className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-slate-950"
            style={{ backgroundColor: contact.color }}
          >
            {contact.label}
          </span>
          <h3 className="mt-2 text-xl font-bold text-white">{contact.title}</h3>
          <p className="mt-1 text-sm text-slate-300">{contact.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
            <span className="text-slate-400">Ubicación: {PROFILE.location}</span>
            {contact.links?.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.url.startsWith('mailto:') ? undefined : 'noreferrer'}
                className="rounded-lg bg-sky-500 px-3 py-1.5 font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
