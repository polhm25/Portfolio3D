import { ArrowDownRight, ExternalLink, Mail, MapPin } from 'lucide-react';
import { PROFILE, type Project } from '../data/projects';
import type { PortfolioSection } from '../data/sections';
import { RevealOnScroll } from './RevealOnScroll';
import { TechBadge } from './TechBadge';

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
    <div className="min-h-screen bg-white text-slate-800">
      {/* 1. Hero / Portada corporativa */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 sm:py-24">
          <RevealOnScroll>
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-widest text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-sky-600" />
                {PROFILE.location}
              </span>
              <span>·</span>
              <span>
                {webGLSupported
                  ? 'Edición web accesible'
                  : 'Modo lectura automático (sin WebGL)'}
              </span>
            </div>

            <h2 className="font-display mt-5 max-w-3xl text-4xl font-medium leading-[1.12] tracking-tight text-slate-950 sm:text-6xl">
              Diseño y desarrollo de software web, móvil e inteligencia artificial.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {about?.description}
            </p>

            <nav
              aria-label="Índice de secciones"
              className="mt-10 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-6 text-sm font-medium text-slate-700"
            >
              <a href="#sobre-mi" className="inline-flex items-center gap-1 hover:text-sky-700">
                01. Sobre mí <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
              <a href="#proyectos" className="inline-flex items-center gap-1 hover:text-sky-700">
                02. Proyectos <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
              <a href="#tecnologias" className="inline-flex items-center gap-1 hover:text-sky-700">
                03. Tecnologías <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
              <a href="#contacto" className="inline-flex items-center gap-1 hover:text-sky-700">
                04. Contacto <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
            </nav>
          </RevealOnScroll>
        </div>
      </section>

      {/* 2. Sobre mí */}
      {about && (
        <section id="sobre-mi" aria-label="Sobre mí" className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 sm:py-20">
            <RevealOnScroll>
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
                    01 · Perfil profesional
                  </p>
                  <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-slate-950 sm:text-4xl">
                    Enfoque de trabajo
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">{about.subtitle}</p>
                </div>

                <div className="space-y-6 lg:col-span-8">
                  <ol className="divide-y divide-slate-200 border-y border-slate-200">
                    {about.highlights.map((item, idx) => (
                      <li key={item} className="flex gap-4 py-4">
                        <span className="font-display text-lg font-medium text-slate-400">
                          0{idx + 1}
                        </span>
                        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">{item}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      )}

      {/* 3. Proyectos (filas editoriales amplias, sin tarjetas) */}
      <section id="proyectos" aria-label="Listado de proyectos" className="border-b border-slate-200 bg-slate-50/50">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 sm:py-20">
          <RevealOnScroll>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
              02 · Portafolio de soluciones
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-slate-950 sm:text-4xl">
              Proyectos seleccionados
            </h2>
          </RevealOnScroll>

          <div className="mt-10 divide-y divide-slate-200 border-t border-slate-200">
            {projects.map((project, index) => {
              const isSelected = project.id === selectedProjectId;
              return (
                <RevealOnScroll key={project.id} delayMs={index * 70}>
                  <article className="py-10">
                    <div className="grid gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-4">
                        <div className="flex items-center gap-3 text-xs text-slate-500">
                          <span className="font-display text-base font-medium text-slate-400">
                            0{index + 1}
                          </span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: project.color }}
                            />
                            {project.status}
                          </span>
                          <span>·</span>
                          <span>{project.year}</span>
                        </div>

                        <h3 className="font-display mt-3 text-2xl font-medium tracking-tight text-slate-950 sm:text-3xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">{project.subtitle}</p>

                        <div className="mt-5 flex flex-wrap items-center gap-4">
                          <button
                            type="button"
                            onClick={() => onSelectProject(isSelected ? null : project.id)}
                            className="text-xs font-semibold uppercase tracking-wider text-sky-700 underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-sky-500"
                          >
                            {isSelected ? 'Cerrar ficha' : 'Abrir ficha'}
                          </button>
                          {project.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-950"
                            >
                              {link.label}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4 lg:col-span-8">
                        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                          {project.summary}
                        </p>
                        <p className="border-l-2 border-slate-300 pl-4 text-sm leading-relaxed text-slate-600">
                          <strong className="font-semibold text-slate-800">Valor aportado: </strong>
                          {project.problemSolved}
                        </p>
                        <ul className="flex flex-wrap gap-1.5 pt-1">
                          {project.stack.map((techItem) => (
                            <TechBadge key={techItem} name={techItem} variant="light" />
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Tecnologías */}
      {tech && tech.techGroups && (
        <section id="tecnologias" aria-label="Tecnologías" className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 sm:py-20">
            <RevealOnScroll>
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
                    03 · Stack técnico
                  </p>
                  <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-slate-950 sm:text-4xl">
                    {tech.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{tech.description}</p>
                </div>

                <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-8">
                  {tech.techGroups.map((group) => (
                    <div
                      key={group.category}
                      className="grid gap-3 py-5 sm:grid-cols-12 sm:items-center"
                    >
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 sm:col-span-4">
                        {group.category}
                      </h3>
                      <ul className="flex flex-wrap gap-1.5 sm:col-span-8">
                        {group.items.map((item) => (
                          <TechBadge key={item} name={item} variant="light" />
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      )}

      {/* 5. Contacto / Cierre corporativo */}
      {contact && (
        <footer id="contacto" aria-label="Contacto" className="bg-slate-950 text-slate-100">
          <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 sm:py-20">
            <RevealOnScroll>
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                    04 · Contacto
                  </p>
                  <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-white sm:text-4xl">
                    {contact.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {contact.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {contact.links?.map((link) => {
                    const isMail = link.url.startsWith('mailto:');
                    return (
                      <a
                        key={link.label}
                        href={link.url}
                        target={isMail ? undefined : '_blank'}
                        rel={isMail ? undefined : 'noreferrer'}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-slate-500 hover:bg-slate-800"
                      >
                        {link.label}
                        {isMail ? (
                          <Mail className="h-3.5 w-3.5 text-sky-400" />
                        ) : (
                          <ExternalLink className="h-3.5 w-3.5 text-sky-400" />
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-6 text-xs text-slate-400">
                <span>
                  {PROFILE.name} · {PROFILE.location}
                </span>
                <span>Portfolio 3D &amp; Edición Web Accesible</span>
              </div>
            </RevealOnScroll>
          </div>
        </footer>
      )}
    </div>
  );
}
