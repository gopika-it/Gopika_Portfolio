import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, GitFork, Github, Users, User } from 'lucide-react';
import {
  COLLABORATIVE_PROJECTS,
  GITHUB_ADDITIONAL_PROJECTS,
  INDIVIDUAL_PROJECTS,
  type ProjectItem,
} from '../data/projects';
import { PROFILE } from '../data/profile';
import { Seo } from '../components/Seo';
import { ProjectPreviewArt } from '../components/ProjectPreviewArt';
import { EditorialExternalButton, EditorialLinkButton } from '../components/Button';
import { Reveal, SplitReveal } from '../components/MotionPrimitives';

function ProjectGalleryRow({ project, index }: { project: ProjectItem; index: number }) {
  const reversed = index % 2 === 1;
  const isCollab = project.ownership === 'collaborative';

  return (
    <Reveal delay={Math.min(index * 0.05, 0.18)}>
      <article className="group grid gap-8 border-b border-burgundy/20 py-12 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
          <Link to={`/projects/${project.slug}`} className="block overflow-hidden">
            <div className="transition-transform duration-500 group-hover:scale-[1.018]">
              <ProjectPreviewArt project={project} aspect="card" />
            </div>
          </Link>
        </div>

        <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="text-burgundy">Plate {project.number}</span>
            <span className="h-3 w-px bg-burgundy/30" />
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 ${
                isCollab
                  ? 'bg-burgundy text-cream'
                  : 'border border-burgundy/35 bg-cream-soft text-burgundy'
              }`}
            >
              {isCollab ? <Users className="h-3 w-3" /> : <User className="h-3 w-3" />}
              {isCollab ? 'Collaborative Project' : 'Individual Project'}
            </span>
            {project.yearNote && <span className="text-ink-muted">{project.yearNote}</span>}
          </div>

          <h3 className="mt-4 font-display text-3xl font-semibold uppercase tracking-wide text-ink sm:text-4xl">
            <Link
              to={`/projects/${project.slug}`}
              className="transition-colors hover:text-burgundy"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-1 font-serif text-lg italic text-burgundy">
            {project.tagline ?? project.subtitle}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            {project.shortDescription}
          </p>

          {/* My contribution brief */}
          <div className="mt-5 border-l-2 border-burgundy/40 pl-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-burgundy">
              My Contribution
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink sm:text-sm">
              {project.myContribution[0]}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-burgundy/25 bg-cream-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <EditorialLinkButton to={`/projects/${project.slug}`} variant="primary">
              View Details
              <ArrowRight className="h-4 w-4" />
            </EditorialLinkButton>
            {project.githubUrl && (
              <EditorialExternalButton href={project.githubUrl} variant="outline">
                <Github className="h-4 w-4" />
                GitHub
              </EditorialExternalButton>
            )}
            {project.liveUrl && (
              <EditorialExternalButton href={project.liveUrl} variant="outline">
                Live Demo
                <ArrowUpRight className="h-4 w-4" />
              </EditorialExternalButton>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function ProjectsPage() {
  const recallProject = INDIVIDUAL_PROJECTS[0];
  const otherIndividual = INDIVIDUAL_PROJECTS.slice(1);

  return (
    <>
      <Seo
        title="Projects — Gopika - Portfolio"
        description="Selected Individual Projects and Collaborative Projects by Gopika S, grounded in verified resume details and public GitHub repositories."
      />

      {/* Masthead */}
      <section className="paper-grain border-b border-burgundy/20 bg-cream pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            Selected Works / 03
          </p>
          <SplitReveal
            as="h1"
            text="PROJECTS"
            immediate
            stagger={0.04}
            className="mt-3 font-poster text-[clamp(3.2rem,10vw,7.4rem)] uppercase leading-[0.88] text-burgundy"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Organized strictly into <strong className="text-ink">Individual Projects</strong> and{' '}
            <strong className="text-ink">Collaborative Projects</strong> so ownership and team
            contributions remain completely transparent.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
            <a
              href="#individual-projects"
              className="border border-burgundy bg-burgundy px-4 py-2.5 text-cream transition-colors hover:bg-burgundy-dark"
            >
              A. Individual ({INDIVIDUAL_PROJECTS.length})
            </a>
            <a
              href="#collaborative-projects"
              className="border border-burgundy px-4 py-2.5 text-burgundy transition-colors hover:bg-burgundy hover:text-cream"
            >
              B. Collaborative ({COLLABORATIVE_PROJECTS.length})
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-burgundy/35 bg-cream-soft px-4 py-2.5 text-burgundy transition-colors hover:border-burgundy"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub Profile
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION A: INDIVIDUAL PROJECTS */}
      <section id="individual-projects" className="scroll-mt-20 bg-cream pt-16 pb-10 sm:pt-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="border-b-2 border-burgundy pb-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-burgundy">
              Section A
            </p>
            <h2 className="mt-1 font-display text-[clamp(2.2rem,5vw,3.8rem)] font-medium uppercase leading-none tracking-[0.02em] text-ink">
              Individual Projects
            </h2>
          </div>

          {/* Highlighted Flagship Spread: RECALL */}
          <Reveal className="mt-10">
            <article className="on-burgundy bg-burgundy p-6 text-cream sm:p-10 lg:p-12">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cream-muted">
                    <span>Major Project Spotlight</span>
                    <span>·</span>
                    <span>{recallProject.yearNote}</span>
                  </div>
                  <h3 className="mt-3 font-display text-5xl font-bold uppercase tracking-wide text-cream sm:text-6xl">
                    {recallProject.title}
                  </h3>
                  <p className="mt-1 font-serif text-2xl italic text-cream-muted">
                    {recallProject.tagline}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-cream/85 sm:text-base">
                    {recallProject.fullDescription}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {recallProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-cream/30 bg-burgundy-dark/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cream"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <EditorialLinkButton to={`/projects/${recallProject.slug}`} variant="inverse">
                      Read Case Study
                      <ArrowRight className="h-4 w-4" />
                    </EditorialLinkButton>
                    {recallProject.liveUrl && (
                      <EditorialExternalButton
                        href={recallProject.liveUrl}
                        variant="outline-inverse"
                      >
                        Live Demo
                        <ArrowUpRight className="h-4 w-4" />
                      </EditorialExternalButton>
                    )}
                    {recallProject.githubUrl && (
                      <EditorialExternalButton
                        href={recallProject.githubUrl}
                        variant="outline-inverse"
                      >
                        <Github className="h-4 w-4" />
                        Repository
                      </EditorialExternalButton>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <Link to={`/projects/${recallProject.slug}`} className="block">
                    <ProjectPreviewArt
                      project={recallProject}
                      aspect="card"
                      className="border-cream/30"
                    />
                  </Link>
                  <div className="mt-4 grid grid-cols-3 gap-3 border-t border-cream/20 pt-4">
                    {recallProject.metaHighlights.map((m) => (
                      <div key={m.label}>
                        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-cream-muted">
                          {m.label}
                        </p>
                        <p className="mt-1 font-display text-base uppercase tracking-wide text-cream">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Remaining Individual Projects */}
          <div className="mt-6">
            {otherIndividual.map((project, idx) => (
              <ProjectGalleryRow key={project.slug} project={project} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION B: COLLABORATIVE PROJECTS */}
      <section
        id="collaborative-projects"
        className="scroll-mt-20 border-t border-burgundy/25 bg-cream-soft pt-16 pb-16 sm:pt-24 sm:pb-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-burgundy pb-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-burgundy">
                Section B
              </p>
              <h2 className="mt-1 font-display text-[clamp(2.2rem,5vw,3.8rem)] font-medium uppercase leading-none tracking-[0.02em] text-ink">
                Collaborative Projects
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-ink-muted sm:text-sm">
              Team-developed projects where my specific contributions are listed clearly and never
              claimed as sole platform ownership.
            </p>
          </div>

          <div className="mt-4">
            {COLLABORATIVE_PROJECTS.map((project, idx) => (
              <ProjectGalleryRow key={project.slug} project={project} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Additional GitHub Repositories Discovered */}
      <section className="border-t border-burgundy/20 bg-cream py-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              From github.com/gopika-it
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium uppercase tracking-wide text-burgundy">
              Additional GitHub Activity
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {GITHUB_ADDITIONAL_PROJECTS.map((repo) => (
              <Reveal key={repo.slug}>
                <article className="flex h-full flex-col border border-burgundy/25 bg-cream-soft p-6">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-burgundy">
                    <span>Public Repository</span>
                    <span>TypeScript</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold uppercase tracking-wide text-ink">
                    {repo.title}
                  </h3>
                  <p className="font-serif text-sm italic text-burgundy">{repo.subtitle}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {repo.shortDescription}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <EditorialLinkButton to={`/projects/${repo.slug}`} variant="outline">
                      View Details
                    </EditorialLinkButton>
                    {repo.githubUrl && (
                      <EditorialExternalButton href={repo.githubUrl} variant="outline">
                        <Github className="h-4 w-4" />
                        GitHub Repo
                      </EditorialExternalButton>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={0.08}>
              <article className="flex h-full flex-col border border-burgundy/25 bg-cream-soft p-6">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-burgundy">
                  <span className="inline-flex items-center gap-1.5">
                    <GitFork className="h-3.5 w-3.5" />
                    Forked Repository
                  </span>
                  <span>Open Source</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold uppercase tracking-wide text-ink">
                  OpenSource-Github-Wall
                </h3>
                <p className="font-serif text-sm italic text-burgundy">
                  First Open-Source Contribution Practice
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  Public fork on GitHub used to practice contributing via forks and pull requests on
                  the OpenSource GitHub Wall repository.
                </p>
                <div className="mt-5">
                  <EditorialExternalButton
                    href="https://github.com/gopika-it/OpenSource-Github-Wall"
                    variant="outline"
                  >
                    <Github className="h-4 w-4" />
                    View Fork
                  </EditorialExternalButton>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Required GitHub Exploration CTA */}
      <section className="on-burgundy border-t border-burgundy-dark bg-burgundy py-16 text-cream sm:py-20">
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
          <Reveal>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-cream-muted">
              <Github className="h-4 w-4 text-cream" />
              github.com/gopika-it
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.9rem,4vw,3rem)] italic font-bold text-cream">
              Want to explore more of my work?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-cream-muted sm:text-base">
              Discover more projects, experiments and code on my GitHub.
            </p>
          </Reveal>

          <EditorialExternalButton href={PROFILE.links.github} variant="inverse">
            Explore My GitHub →
          </EditorialExternalButton>
        </div>
      </section>
    </>
  );
}
