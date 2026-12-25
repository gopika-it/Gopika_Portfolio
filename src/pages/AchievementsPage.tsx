import { useRef, useState } from 'react';
import {
  Award,
  ArrowUpRight,
  Expand,
  FileBadge,
  Presentation,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  HACKATHONS,
  INTERNSHIP_CERTIFICATE,
  OTHER_ACHIEVEMENTS,
  PAPER_PRESENTATIONS,
  type AchievementEntry,
} from '../data/achievements';
import { Seo } from '../components/Seo';
import { Reveal, SplitReveal } from '../components/MotionPrimitives';

export default function AchievementsPage() {
  const [selectedCert, setSelectedCert] = useState<AchievementEntry | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openCertificate = (cert: AchievementEntry) => {
    setSelectedCert(cert);
    dialogRef.current?.showModal();
  };

  const closeCertificate = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <Seo
        title="Achievements & Certifications — Gopika - Portfolio"
        description="Certifications, Marcello Tech internship certificate, Zero Origin 2026 hackathon shortlist, paper presentations, LeetCode milestone, and GitHub badges."
      />

      <section className="paper-grain border-b border-burgundy/20 bg-cream pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            Recognition / 05
          </p>
          <SplitReveal
            as="h1"
            text="ACHIEVEMENTS"
            immediate
            stagger={0.035}
            className="mt-3 font-poster text-[clamp(2.9rem,9vw,6.8rem)] uppercase leading-[0.88] text-burgundy"
          />
          <p className="mt-4 max-w-2xl font-serif text-xl italic leading-relaxed text-ink sm:text-2xl">
            Certifications, hackathons, paper presentations, problem-solving milestones, and design
            recognition.
          </p>
        </div>
      </section>

      {/* 1. CERTIFICATIONS */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3 border-b-2 border-burgundy pb-4">
            <Award className="h-6 w-6 text-burgundy" />
            <h2 className="font-display text-3xl font-medium uppercase tracking-wide text-ink sm:text-4xl">
              Certifications
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between border border-burgundy/25 bg-cream-soft p-6 sm:p-7">
                  <div>
                    {cert.image ? (
                      <button
                        type="button"
                        onClick={() => openCertificate(cert)}
                        aria-label={`View full-size certificate: ${cert.title}`}
                        className="group relative mb-5 block w-full overflow-hidden border border-burgundy/25 bg-white p-2 cursor-pointer"
                      >
                        <div className="aspect-[16/11] w-full overflow-hidden">
                          <img
                            src={cert.image}
                            alt={cert.imageAlt ?? `${cert.title} certificate`}
                            loading="lazy"
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-burgundy/30 bg-cream/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-burgundy opacity-90 transition-opacity group-hover:opacity-100">
                          <Expand className="h-3 w-3" />
                          View Full
                        </span>
                      </button>
                    ) : (
                      <div className="mb-5 flex aspect-[16/11] flex-col items-center justify-center border border-dashed border-burgundy/35 bg-cream p-4 text-center">
                        <FileBadge className="h-6 w-6 text-burgundy/60" />
                        <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                          Certificate Image Placeholder
                        </span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-burgundy">
                      <span>{cert.issuer}</span>
                      <span>
                        {cert.category}
                        {cert.year ? ` · ${cert.year}` : ''}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-ink">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{cert.detail}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. INTERNSHIP CERTIFICATE (Deep burgundy feature band) */}
      <section className="on-burgundy bg-burgundy py-16 text-cream sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid gap-10 border border-cream/25 bg-burgundy-dark/40 p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-muted">
                  Internship Certificate · {INTERNSHIP_CERTIFICATE.year}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-cream sm:text-4xl">
                  {INTERNSHIP_CERTIFICATE.issuer}
                </h2>
                <p className="mt-2 font-display text-xl uppercase tracking-wide text-cream-muted">
                  {INTERNSHIP_CERTIFICATE.title}
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/80 sm:text-base">
                  {INTERNSHIP_CERTIFICATE.detail}
                </p>
              </div>
              <div className="lg:col-span-5">
                {INTERNSHIP_CERTIFICATE.image ? (
                  <button
                    type="button"
                    onClick={() => openCertificate(INTERNSHIP_CERTIFICATE)}
                    aria-label="View full-size Marcello Tech internship certificate"
                    className="group relative block w-full overflow-hidden border border-cream/35 bg-white p-2 cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={INTERNSHIP_CERTIFICATE.image}
                        alt={INTERNSHIP_CERTIFICATE.imageAlt ?? INTERNSHIP_CERTIFICATE.title}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-burgundy/30 bg-cream/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-burgundy">
                      <Expand className="h-3 w-3" />
                      Enlarge
                    </span>
                  </button>
                ) : (
                  <div className="flex aspect-[4/3] flex-col items-center justify-center border border-dashed border-cream/40 bg-burgundy/60 p-6 text-center">
                    <FileBadge className="h-8 w-8 text-cream/75" />
                    <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cream-muted">
                      Marcello Tech Certificate Placeholder
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. HACKATHONS & PAPER PRESENTATIONS */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1380px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 border-b-2 border-burgundy pb-4">
              <Trophy className="h-6 w-6 text-burgundy" />
              <h2 className="font-display text-3xl font-medium uppercase tracking-wide text-ink">
                Hackathons
              </h2>
            </div>
            <div className="mt-8 space-y-5">
              {HACKATHONS.map((hack) => (
                <Reveal key={hack.id}>
                  <article className="border border-burgundy/30 bg-cream-soft p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-burgundy">
                      <span>{hack.issuer}</span>
                      <span className="bg-burgundy px-2.5 py-0.5 text-cream">{hack.category}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-bold text-ink">{hack.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">{hack.detail}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 border-b-2 border-burgundy pb-4">
              <Presentation className="h-6 w-6 text-burgundy" />
              <h2 className="font-display text-3xl font-medium uppercase tracking-wide text-ink">
                Paper Presentations
              </h2>
            </div>
            <div className="mt-8 space-y-4">
              {PAPER_PRESENTATIONS.map((paper, idx) => (
                <Reveal key={paper.id} delay={idx * 0.06}>
                  <article className="border border-burgundy/25 bg-cream-soft p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-burgundy">
                      {paper.category}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-bold text-ink">
                      {paper.issuer}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{paper.detail}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. OTHER ACHIEVEMENTS */}
      <section className="border-t border-burgundy/20 bg-cream-soft py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3 border-b-2 border-burgundy pb-4">
            <Sparkles className="h-6 w-6 text-burgundy" />
            <h2 className="font-display text-3xl font-medium uppercase tracking-wide text-ink">
              Other Achievements
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OTHER_ACHIEVEMENTS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between border border-burgundy/25 bg-cream p-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-burgundy">
                      {item.category}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
                  </div>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-burgundy hover:opacity-75"
                    >
                      Verify on {item.issuer}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Native accessible certificate lightbox */}
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeCertificate();
        }}
        className="m-auto w-[min(94vw,980px)] border border-burgundy bg-cream p-0 text-ink backdrop:bg-burgundy-dark/80"
        aria-label={selectedCert ? selectedCert.title : 'Certificate preview'}
      >
        {selectedCert && (
          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-burgundy/20 px-5 py-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-burgundy">
                  {selectedCert.issuer}
                  {selectedCert.year ? ` · ${selectedCert.year}` : ''}
                </p>
                <h3 className="mt-1 font-serif text-lg font-bold text-ink sm:text-xl">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeCertificate}
                aria-label="Close certificate preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-burgundy/35 text-burgundy transition-colors hover:bg-burgundy hover:text-cream cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex max-h-[78svh] items-center justify-center overflow-auto bg-white p-4">
              <img
                src={selectedCert.image}
                alt={selectedCert.imageAlt ?? selectedCert.title}
                className="max-h-[72svh] w-auto max-w-full object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
