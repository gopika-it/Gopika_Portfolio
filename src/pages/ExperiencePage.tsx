import { ArrowRight, Calendar, CheckSquare, FileText, Smartphone } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/experience';
import { INTERNSHIP_CERTIFICATE } from '../data/achievements';
import { Seo } from '../components/Seo';
import { EditorialLinkButton } from '../components/Button';
import { Reveal, SplitReveal } from '../components/MotionPrimitives';

export default function ExperiencePage() {
  return (
    <>
      <Seo
        title="Experience — Gopika - Portfolio"
        description="Internship experience of Gopika S at Marcello Tech — Software Testing & Automation Intern focused on manual Android APK testing and AI-powered QA workflows."
      />

      <section className="paper-grain border-b border-burgundy/20 bg-cream pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            Practice / 04
          </p>
          <SplitReveal
            as="h1"
            text="EXPERIENCE"
            immediate
            stagger={0.04}
            className="mt-3 font-poster text-[clamp(3.2rem,10vw,7.4rem)] uppercase leading-[0.88] text-burgundy"
          />
          <p className="mt-4 max-w-2xl font-serif text-xl italic leading-relaxed text-ink sm:text-2xl">
            Hands-on exposure to software testing, manual APK verification, and structured bug
            documentation.
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <ol className="relative space-y-12 border-l-2 border-burgundy pl-7 sm:pl-12">
            {EXPERIENCE_LIST.map((exp) => (
              <li key={exp.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[37px] top-1.5 h-4 w-4 border-2 border-burgundy bg-burgundy sm:-left-[57px]"
                />

                <Reveal>
                  <div className="grid gap-10 lg:grid-cols-12">
                    {/* Left metadata column */}
                    <div className="lg:col-span-4">
                      <p className="inline-flex items-center gap-2 border border-burgundy/30 bg-cream-soft px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-burgundy">
                        <Calendar className="h-3.5 w-3.5" />
                        {exp.period}
                      </p>

                      <h2 className="mt-5 font-display text-4xl font-semibold uppercase tracking-wide text-ink">
                        {exp.company}
                      </h2>
                      <p className="mt-1 font-serif text-xl italic text-burgundy">{exp.role}</p>
                      <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                        Programme: {exp.programme}
                      </p>
                      <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                        {exp.duration}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {exp.focusAreas.map((area) => (
                          <span
                            key={area}
                            className="border border-burgundy/25 bg-cream-deep px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-burgundy"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right detail column */}
                    <div className="space-y-8 border border-burgundy/25 bg-cream-soft p-6 sm:p-10 lg:col-span-8">
                      <p className="text-base leading-relaxed text-ink">{exp.summary}</p>

                      <div>
                        <h3 className="font-display text-lg uppercase tracking-wider text-burgundy">
                          Responsibilities
                        </h3>
                        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                          {exp.responsibilities.map((item) => (
                            <li key={item} className="flex items-start gap-3">
                              <CheckSquare className="mt-1 h-4 w-4 shrink-0 text-burgundy" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid gap-4 border-t border-burgundy/20 pt-6 sm:grid-cols-2">
                        <div className="flex items-start gap-3">
                          <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                          <p className="text-sm leading-relaxed text-ink-muted">
                            {exp.takeaways[0]}
                          </p>
                        </div>
                        <div className="flex items-start gap-3">
                          <FileText className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                          <p className="text-sm leading-relaxed text-ink-muted">
                            {exp.takeaways[1]}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-burgundy/20 pt-5 font-mono text-[11px] leading-relaxed text-ink-muted">
                        Scope note: Focused on manual Android APK testing, exploring AI-powered
                        testing tools, and QA bug documentation. No unverified test-automation
                        frameworks are claimed.
                      </div>

                      {INTERNSHIP_CERTIFICATE.image && (
                        <div className="border-t border-burgundy/20 pt-6">
                          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-burgundy">
                            Certificate of Completion · Issued 23 November 2026
                          </p>
                          <div className="overflow-hidden border border-burgundy/25 bg-white p-2">
                            <img
                              src={INTERNSHIP_CERTIFICATE.image}
                              alt={INTERNSHIP_CERTIFICATE.imageAlt ?? INTERNSHIP_CERTIFICATE.title}
                              loading="lazy"
                              className="mx-auto max-h-[380px] w-full object-contain"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-burgundy/20 pt-10">
            <p className="max-w-xl font-serif text-xl italic text-burgundy">
              Explore the internship certificate alongside certifications, hackathons, and badges.
            </p>
            <EditorialLinkButton to="/achievements" variant="primary">
              View Achievements
              <ArrowRight className="h-4 w-4" />
            </EditorialLinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
