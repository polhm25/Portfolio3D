import { PROFILE, type Project } from '../data/projects';

interface AccessibleView2DProps {
  projects: Project[];
  selectedId: string | null;
  webGLSupported: boolean;
  onSelectProject: (id: string | null) => void;
}

export function AccessibleView2D({
  projects,
  selectedId,
  webGLSupported,
  onSelectProject,
}: AccessibleView2DProps) {
  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:pt-24">
      <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-lg font-semibold text-white">Vista 2D accesible</h2>
        <p className="mt-1 text-sm text-slate-300">
          {webGLSupported
            ? 'Modo lectura con la misma fuente de datos que la escena 3D. Puedes volver a la escena 3D cuando quieras desde la barra superior.'
            : 'WebGL no está disponible en este dispositivo, así que se ha activado automáticamente la Vista 2D completa.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400">
          <span>Ubicación: {PROFILE.location}</span>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="text-sky-400 hover:underline">
            GitHub ↗
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="text-sky-400 hover:underline">
            LinkedIn ↗
          </a>
        </div>
      </section>

      <section aria-label="Listado de proyectos" className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => {
          const isSelected = project.id === selectedId;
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
                <h3 className="mt-3 text-lg font-bold text-white">{project.title}</h3>
                <p className="text-sm text-slate-400">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>
                <p className="mt-2 text-xs text-slate-400">
                  <strong className="text-slate-300">Problema resuelto:</strong> {project.problemSolved}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-950 px-2 py-0.5 text-xs text-slate-300"
                    >
                      {tech}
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
      </section>
    </main>
  );
}
