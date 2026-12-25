import { ArrowRight, Code2, Globe2, GraduationCap, Lightbulb } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Seo } from '../components/Seo';
import { MosaicFrame } from '../components/MosaicFrame';
import { EditorialLinkButton } from '../components/Button';
import { Reveal, SplitReveal } from '../components/MotionPrimitives';

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About — Gopika - Portfolio"
        description="About Gopika S: B.Tech Information Technology student at Nandha Engineering College, academic background, learning philosophy, and problem-solving journey."
      />

      {/* Page masthead */}
      <section className="paper-grain border-b border-burgundy/20 bg-cream pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            Profile / 01
          </p>
          <SplitReveal
            as="h1"
            text="ABOUT ME"
            immediate
            stagger={0.04}
            className="mt-3 font-poster text-[clamp(3.2rem,10vw,7.4rem)] uppercase leading-[0.88] text-burgundy"
          />
          <p className="mt-4 max-w-2xl font-serif text-xl italic leading-relaxed text-ink sm:text-2xl">
            Curiosity backed by fundamentals, steady problem-solving, and practical software builds.
          </p>
        </div>
      </section>

      {/* Narrative + Mosaic split */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1380px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="space-y-8 lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-2xl font-medium uppercase tracking-wide text-burgundy">
                Personal Introduction
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink sm:text-lg">
                {PROFILE.aboutIntro}
              </p>
            </Reveal>

            <div className="grid gap-6 border-t border-burgundy/20 pt-8 sm:grid-cols-2">
              <Reveal delay={0.06}>
                <div className="flex items-center gap-2.5 text-burgundy">
                  <Code2 className="h-5 w-5" />
                  <h3 className="font-display text-lg uppercase tracking-wide">
                    Problem-Solving Journey
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {PROFILE.problemSolvingJourney}
                </p>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="flex items-center gap-2.5 text-burgundy">
                  <Lightbulb className="h-5 w-5" />
                  <h3 className="font-display text-lg uppercase tracking-wide">
                    Learning Philosophy
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {PROFILE.learningPhilosophy}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.16} className="border-t border-burgundy/20 pt-8">
              <h2 className="font-display text-2xl font-medium uppercase tracking-wide text-burgundy">
                Career Interests
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                {PROFILE.careerInterests}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-burgundy">
                  <Globe2 className="h-4 w-4" />
                  Languages Spoken:
                </span>
                {PROFILE.languages.map((lang) => (
                  <span
                    key={lang}
                    className="border border-burgundy/30 bg-cream-soft px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <MosaicFrame
                variant="hero"
                imageSrc="/images/profile.jpg"
                imageAlt="Portrait of Gopika S"
                imagePositionClass="object-[28%_18%]"
                className="aspect-[4/4.8] w-full max-w-[440px] lg:ml-auto"
              />
              <div className="mt-6 max-w-[440px] border border-burgundy/25 bg-cream-soft p-5 lg:ml-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-display text-3xl font-bold text-burgundy">9.2</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      B.Tech CGPA
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-bold text-burgundy">
                      {PROFILE.leetcodeCount}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      LeetCode Solved
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Education Timeline (Deep Burgundy editorial section) */}
      <section className="on-burgundy bg-burgundy py-20 text-cream sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-cream/20 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream-muted">
                Academic Timeline
              </p>
              <SplitReveal
                as="h2"
                text="EDUCATION"
                stagger={0.04}
                className="mt-2 font-display text-[clamp(2.6rem,5.5vw,4.4rem)] font-medium uppercase leading-none tracking-[0.03em] text-cream"
              />
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream-muted">
              <GraduationCap className="h-4 w-4 text-cream" />
              <span>Tiruppur &amp; Erode, Tamil Nadu</span>
            </div>
          </div>

          <ol className="relative mt-12 space-y-10 border-l border-cream/25 pl-7 sm:pl-10">
            {PROFILE.education.map((edu, idx) => (
              <li key={edu.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[35px] top-1.5 h-3.5 w-3.5 border border-cream sm:-left-[47px] ${
                    edu.current ? 'bg-cream' : 'bg-burgundy'
                  }`}
                />
                <Reveal delay={idx * 0.08}>
                  <div className="grid gap-4 border-b border-cream/15 pb-9 md:grid-cols-12 md:items-start">
                    <div className="md:col-span-3">
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-cream-muted">
                        {edu.period}
                      </p>
                      <div className="mt-2 inline-flex items-baseline gap-2 border border-cream/30 bg-burgundy-dark/70 px-3 py-1.5">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-cream-muted">
                          {edu.scoreLabel}
                        </span>
                        <span className="font-display text-2xl font-bold text-cream">
                          {edu.scoreValue}
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-9">
                      <h3 className="font-serif text-2xl font-bold text-cream sm:text-3xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 font-display text-lg uppercase tracking-wide text-cream-muted">
                        {edu.institution} · {edu.location}
                      </p>
                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-cream/80">
                        {edu.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 bg-cream" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-wrap gap-4">
            <EditorialLinkButton to="/skills" variant="inverse">
              Explore Technical Skills
              <ArrowRight className="h-4 w-4" />
            </EditorialLinkButton>
            <EditorialLinkButton to="/projects" variant="outline-inverse">
              View Projects
            </EditorialLinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
