import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Code2, Github, GraduationCap, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { FEATURED_PROJECTS } from '../data/projects';
import { Seo } from '../components/Seo';
import { MosaicFrame } from '../components/MosaicFrame';
import { ProjectPreviewArt } from '../components/ProjectPreviewArt';
import { REFERENCE_PILL_BADGES, SkillGlyph } from '../components/TechIcons';
import { EditorialExternalButton, EditorialLinkButton } from '../components/Button';
import { EDITORIAL_EASE, ParallaxFrame, Reveal, SplitReveal } from '../components/MotionPrimitives';

export default function HomePage() {
  const prefersReduced = useReducedMotion();
  const leadProject = FEATURED_PROJECTS[0];
  const secondaryProjects = FEATURED_PROJECTS.slice(1, 5);

  return (
    <>
      <Seo
        title="Gopika S — Software Developer Portfolio"
        description="Portfolio of Gopika S, a B.Tech Information Technology student at Nandha Engineering College building full-stack applications and AI-assisted learning tools."
      />

      {/* 1. MAGAZINE COVER HERO (Cream) */}
      <section className="paper-grain relative overflow-hidden bg-cream pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          {/* Top edition line */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-burgundy/20 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
            <span>Issue 01 · Tiruppur, Tamil Nadu, India</span>
            <span>B.Tech IT (2025–2029) · CGPA {PROFILE.academicHighlight.cgpa}</span>
          </div>

          {/* Oversized PORTFOLIO masthead + overlapping italic serif GOPIKA S */}
          <div className="relative pt-1 pb-4 sm:pb-6">
            <SplitReveal
              as="p"
              text="PORTFOLIO"
              immediate
              stagger={0.04}
              className="block w-full font-poster text-[clamp(4.1rem,17.8vw,14.8rem)] uppercase leading-[0.84] tracking-[-0.015em] text-burgundy select-none"
            />
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: EDITORIAL_EASE }}
              className="hero-signature-stroke relative -mt-[0.34em] text-right font-serif text-[clamp(2.9rem,9.2vw,7.4rem)] italic font-extrabold leading-[0.92] tracking-[-0.02em] text-burgundy sm:-mt-[0.4em]"
            >
              {PROFILE.name}
            </motion.h1>
          </div>

          {/* Asymmetric lower hero composition */}
          <div className="mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Reveal delay={0.12}>
                <div className="mb-5 flex flex-col gap-0.5 font-display text-lg font-medium uppercase tracking-[0.06em] text-burgundy sm:text-xl">
                  <span>Software Developer</span>
                  <span>B.Tech Information Technology Student</span>
                  <span className="text-ink-muted">Full-Stack Development Enthusiast</span>
                </div>

                <h2 className="max-w-2xl font-serif text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.015em] text-ink">
                  {PROFILE.headline}
                </h2>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[1.06rem]">
                  {PROFILE.heroDescription}
                </p>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <EditorialLinkButton to="/projects" variant="primary">
                    View My Work
                    <ArrowRight className="h-4 w-4" />
                  </EditorialLinkButton>
                  <EditorialLinkButton to="/about" variant="outline">
                    Explore My Journey
                  </EditorialLinkButton>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-burgundy/20 pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-burgundy">
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-opacity hover:opacity-70"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-opacity hover:opacity-70"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.links.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-opacity hover:opacity-70"
                  >
                    <Code2 className="h-4 w-4" />
                    LeetCode ({PROFILE.leetcodeCount})
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <ParallaxFrame offset={18}>
                <MosaicFrame
                  variant="hero"
                  imageSrc="/images/profile-about.jpg"
                  imageAlt="Portrait of Gopika S"
                  imagePositionClass="object-[50%_28%]"
                  className="aspect-[4/4.6] w-full max-w-[440px] lg:ml-auto"
                />
              </ParallaxFrame>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEEP BURGUNDY ABOUT ME BAND (direct reference homage) */}
      <section className="on-burgundy relative overflow-hidden bg-burgundy text-cream">
        <div className="mx-auto grid max-w-[1380px] lg:grid-cols-12">
          <div className="flex flex-col justify-between px-5 py-16 sm:px-8 sm:py-20 lg:col-span-7 lg:px-12 lg:py-24">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream-muted">
                01 / Short Introduction
              </p>
              <SplitReveal
                as="h2"
                text="ABOUT ME"
                stagger={0.04}
                className="mt-3 font-display text-[clamp(2.8rem,6.4vw,4.9rem)] font-medium uppercase leading-[0.95] tracking-[0.03em] text-cream"
              />
              <p className="mt-6 max-w-xl text-base leading-relaxed text-cream-muted sm:text-[1.05rem]">
                {PROFILE.aboutIntro}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/75 sm:text-base">
                {PROFILE.learningPhilosophy}
              </p>

              {/* Signature Cream Pill-Shaped Tech Icon Bar from reference image */}
              <div className="mt-10">
                <p className="mb-3 font-serif text-xl italic text-cream">Core Stack</p>
                <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-cream px-5 py-3 text-burgundy shadow-none">
                  {REFERENCE_PILL_BADGES.map((badge) => (
                    <span
                      key={badge.label}
                      title={badge.label}
                      className="inline-flex items-center gap-1.5 px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider"
                    >
                      <SkillGlyph icon={badge.icon} className="h-4 w-4" />
                      <span className="hidden sm:inline">{badge.label}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <EditorialLinkButton to="/about" variant="inverse">
                  Read Full Story
                  <ArrowRight className="h-4 w-4" />
                </EditorialLinkButton>
                <Link
                  to="/skills"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-cream underline underline-offset-4 transition-opacity hover:opacity-75"
                >
                  Inspect All Skills
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <MosaicFrame
              variant="about"
              imageSrc="/images/profile.jpg"
              imageAlt="Gopika S in editorial grid frame"
              imagePositionClass="object-[28%_18%]"
              className="h-full min-h-[380px] w-full border-y-0 border-r-0 lg:min-h-[540px]"
            />
          </div>
        </div>
      </section>

      {/* 3. FEATURED WORKS (Cream editorial magazine spread) */}
      <section className="bg-cream py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-burgundy/20 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                02 / Curated Portfolio
              </p>
              <SplitReveal
                as="h2"
                text="MY WORKS"
                stagger={0.04}
                className="mt-2 font-display text-[clamp(2.8rem,6.4vw,4.9rem)] font-medium uppercase leading-[0.95] tracking-[0.03em] text-burgundy"
              />
            </div>
            <EditorialLinkButton to="/projects" variant="outline">
              Browse All Projects
              <ArrowRight className="h-4 w-4" />
            </EditorialLinkButton>
          </div>

          {/* Flagship Lead Spread: RECALL */}
          {leadProject && (
            <Reveal className="mt-12">
              <article className="group grid gap-8 border-b border-burgundy/20 pb-14 lg:grid-cols-12 lg:items-center lg:gap-12">
                <Link
                  to={`/projects/${leadProject.slug}`}
                  className="block overflow-hidden lg:col-span-7"
                >
                  <div className="transition-transform duration-500 group-hover:scale-[1.015]">
                    <ProjectPreviewArt project={leadProject} aspect="hero" />
                  </div>
                </Link>

                <div className="lg:col-span-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-burgundy">
                    {leadProject.categoryLabel}
                  </p>
                  <h3 className="mt-3 font-display text-4xl font-semibold uppercase tracking-wide text-ink sm:text-5xl">
                    {leadProject.title}
                  </h3>
                  {leadProject.tagline && (
                    <p className="mt-1 font-serif text-xl italic text-burgundy">
                      {leadProject.tagline}
                    </p>
                  )}
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {leadProject.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {leadProject.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="border border-burgundy/25 bg-cream-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-burgundy"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <EditorialLinkButton to={`/projects/${leadProject.slug}`} variant="primary">
                      View Details
                      <ArrowRight className="h-4 w-4" />
                    </EditorialLinkButton>
                    {leadProject.liveUrl && (
                      <EditorialExternalButton href={leadProject.liveUrl} variant="outline">
                        Live Demo
                        <ArrowUpRight className="h-4 w-4" />
                      </EditorialExternalButton>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Secondary editorial grid */}
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {secondaryProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.08}>
                <article className="group flex h-full flex-col border-b border-burgundy/20 pb-8">
                  <Link to={`/projects/${project.slug}`} className="block overflow-hidden">
                    <div className="transition-transform duration-500 group-hover:scale-[1.02]">
                      <ProjectPreviewArt project={project} aspect="card" />
                    </div>
                  </Link>

                  <div className="mt-5 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-burgundy">
                    <span>
                      {project.ownership === 'collaborative'
                        ? 'Collaborative Project'
                        : 'Individual Project'}
                    </span>
                    <span>Plate {project.number}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold uppercase tracking-wide text-ink sm:text-3xl">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="transition-colors hover:text-burgundy"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                    {project.shortDescription}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {project.technologies.slice(0, 3).join(' · ')}
                    </span>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-burgundy transition-transform group-hover:translate-x-1"
                    >
                      Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECHNICAL INTERESTS & EDUCATION HIGHLIGHT */}
      <section className="border-t border-burgundy/20 bg-cream-soft py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1380px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                03 / Focus Areas
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-medium uppercase leading-none tracking-[0.02em] text-burgundy">
                Technical Interests
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {PROFILE.technicalInterests.map((interest, idx) => (
                <Reveal key={interest.title} delay={idx * 0.06}>
                  <div className="border-t border-burgundy/30 pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-burgundy">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1.5 font-serif text-lg font-bold text-ink">
                      {interest.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {interest.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Framed Burgundy Education Highlight Card */}
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <div className="on-burgundy flex h-full flex-col justify-between bg-burgundy p-8 text-cream sm:p-10">
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-cream-muted">
                    <span>Education Highlight</span>
                    <GraduationCap className="h-5 w-5 text-cream" />
                  </div>
                  <p className="mt-6 font-display text-6xl font-bold leading-none text-cream sm:text-7xl">
                    {PROFILE.academicHighlight.cgpa}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-cream-muted">
                    Current CGPA · B.Tech IT
                  </p>

                  <h3 className="mt-8 font-serif text-2xl font-bold text-cream">
                    {PROFILE.academicHighlight.institution}
                  </h3>
                  <p className="mt-1 text-sm text-cream-muted">
                    {PROFILE.academicHighlight.degree} · {PROFILE.academicHighlight.period}
                  </p>
                </div>

                <div className="mt-10 border-t border-cream/20 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream-muted">
                      {PROFILE.leetcodeCount} LeetCode Solved
                    </span>
                    <EditorialLinkButton to="/experience" variant="outline-inverse">
                      Internship
                      <ArrowRight className="h-4 w-4" />
                    </EditorialLinkButton>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. CONTACT CTA STRIP */}
      <section className="border-t border-burgundy/20 bg-cream py-16 sm:py-20">
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              Next Step
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,4vw,3.1rem)] italic font-bold leading-tight text-burgundy">
              Have an idea? Let&apos;s build something practical.
            </h2>
          </Reveal>
          <EditorialLinkButton to="/contact" variant="primary">
            Start a Conversation
            <ArrowRight className="h-4 w-4" />
          </EditorialLinkButton>
        </div>
      </section>
    </>
  );
}
