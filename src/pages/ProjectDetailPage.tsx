import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Info,
  Users,
  User,
} from 'lucide-react';
import { ALL_PROJECTS } from '../data/projects';
import { Seo } from '../components/Seo';
import { ProjectPreviewArt } from '../components/ProjectPreviewArt';
import { EditorialExternalButton, EditorialLinkButton } from '../components/Button';
import { Reveal, SplitReveal } from '../components/MotionPrimitives';
import NotFoundPage from './NotFoundPage';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = ALL_PROJECTS.findIndex((p) => p.slug === slug);

  if (index === -1) {
    return <NotFoundPage />;
  }

  const project = ALL_PROJECTS[index];
  const prevProject = ALL_PROJECTS[(index - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length];
  const nextProject = ALL_PROJECTS[(index + 1) % ALL_PROJECTS.length];
  const isCollab = project.ownership === 'collaborative';

  return (
    <>
      <Seo
        title={`${project.title} — Gopika - Portfolio`}
        description={project.shortDescription}
      />

      {/* Header */}
      <section className="paper-grain border-b border-burgundy/20 bg-cream pt-10 pb-14 sm:pt-14 sm:pb-18">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-burgundy transition-opacity hover:opacity-70"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Projects
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span className="text-burgundy">Plate {project.number}</span>
            <span className="h-3 w-px bg-burgundy/30" />
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 ${
                isCollab
                  ? 'bg-burgundy text-cream'
                  : 'border border-burgundy/35 bg-cream-soft text-burgundy'
              }`}
            >
              {isCollab ? <Users className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
              {project.categoryLabel}
            </span>
            {project.yearNote && <span className="text-ink-muted">{project.yearNote}</span>}
          </div>

          <SplitReveal
            as="h1"
            text={project.title}
            immediate
            stagger={0.03}
            className="mt-5 font-poster text-[clamp(2.8rem,8.5vw,6.4rem)] uppercase leading-[0.9] text-burgundy"
          />

          <p className="mt-3 font-serif text-2xl italic text-ink sm:text-3xl">
            {project.tagline ?? project.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <EditorialExternalButton href={project.liveUrl} variant="primary">
                Live Demo
                <ArrowUpRight className="h-4 w-4" />
              </EditorialExternalButton>
            )}
            {project.githubUrl && (
              <EditorialExternalButton
                href={project.githubUrl}
                variant={project.liveUrl ? 'outline' : 'primary'}
              >
                <Github className="h-4 w-4" />
                View Repository on GitHub
              </EditorialExternalButton>
            )}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          {/* Editorial preview plate + highlight rail */}
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <ProjectPreviewArt project={project} aspect="hero" />
              </div>
              <div className="flex flex-col justify-between border border-burgundy/25 bg-cream-soft p-6 lg:col-span-4">
                <div className="space-y-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-burgundy">
                    Snapshot
                  </p>
                  {project.metaHighlights.map((item) => (
                    <div key={item.label} className="border-b border-burgundy/15 pb-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        {item.label}
                      </p>
                      <p className="mt-1 font-display text-2xl font-medium uppercase tracking-wide text-ink">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 font-mono text-[10px] leading-relaxed text-ink-muted">
                  Preview plate above is a conceptual editorial schematic. Actual screenshots can be
                  placed here without changing the layout.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Two-column editorial narrative */}
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-7">
              <Reveal>
                <h2 className="font-display text-2xl font-medium uppercase tracking-wide text-burgundy">
                  Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink sm:text-lg">
                  {project.fullDescription}
                </p>
              </Reveal>

              {project.workflowStages && (
                <Reveal>
                  <h2 className="font-display text-2xl font-medium uppercase tracking-wide text-burgundy">
                    Core Platform Workflow
                  </h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {project.workflowStages.map((stage) => (
                      <div
                        key={stage.title}
                        className="border border-burgundy/25 bg-cream-soft p-5"
                      >
                        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-burgundy">
                          {stage.title}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                          {stage.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}

              <Reveal>
                <h2 className="font-display text-2xl font-medium uppercase tracking-wide text-burgundy">
                  Key Features
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 border-b border-burgundy/12 pb-3 text-sm leading-relaxed text-ink-muted sm:text-base"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-burgundy" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              {project.architectureNote && (
                <Reveal>
                  <div className="border-l-2 border-burgundy bg-cream-soft p-6">
                    <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-burgundy">
                      Deployment &amp; Architecture
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {project.architectureNote}
                    </p>
                  </div>
                </Reveal>
              )}
            </div>

            <aside className="space-y-8 lg:col-span-5">
              <Reveal>
                <div className="on-burgundy bg-burgundy p-7 text-cream sm:p-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-muted">
                    {isCollab ? 'Team Role Scope' : 'Ownership'}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-medium uppercase tracking-wide text-cream">
                    My Contribution
                  </h2>
                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-cream/85">
                    {project.myContribution.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-cream" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="border border-burgundy/25 bg-cream-soft p-7">
                  <h2 className="font-display text-xl font-medium uppercase tracking-wide text-burgundy">
                    Technology Stack
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-burgundy/30 bg-cream px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              {project.disclaimer && (
                <Reveal delay={0.12}>
                  <div className="flex items-start gap-3 border border-burgundy/30 bg-cream-deep/70 p-5 text-xs leading-relaxed text-ink">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />
                    <p>{project.disclaimer}</p>
                  </div>
                </Reveal>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* Previous / Next Navigation */}
      <section className="border-t border-burgundy/25 bg-cream-soft py-12">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group flex flex-col gap-1 transition-colors hover:text-burgundy"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              Previous Project
            </span>
            <span className="font-display text-2xl font-semibold uppercase tracking-wide">
              {prevProject.title}
            </span>
          </Link>

          <EditorialLinkButton to="/projects" variant="outline">
            All Projects
          </EditorialLinkButton>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="group flex flex-col items-start gap-1 text-left transition-colors hover:text-burgundy sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              Next Project
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="font-display text-2xl font-semibold uppercase tracking-wide">
              {nextProject.title}
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
