import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CORE_CONCEPTS, SKILL_CATEGORIES } from '../data/skills';
import { Seo } from '../components/Seo';
import { SkillGlyph } from '../components/TechIcons';
import { EditorialLinkButton } from '../components/Button';
import { EDITORIAL_EASE, Reveal, SplitReveal } from '../components/MotionPrimitives';

export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <>
      <Seo
        title="Skills — Gopika - Portfolio"
        description="Technical skills of Gopika S organized by category: Programming Languages, Frontend, Backend, Databases, and Developer Tools."
      />

      <section className="paper-grain border-b border-burgundy/20 bg-cream pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            Toolkit / 02
          </p>
          <SplitReveal
            as="h1"
            text="SKILLS"
            immediate
            stagger={0.045}
            className="mt-3 font-poster text-[clamp(3.2rem,10vw,7.4rem)] uppercase leading-[0.88] text-burgundy"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Technologies and concepts I work with across coursework, individual full-stack builds,
            collaborative team projects, and problem-solving practice. Grouped honestly by category
            — without arbitrary percentages or progress bars.
          </p>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activeCategory === 'all'
                  ? 'border-burgundy bg-burgundy text-cream'
                  : 'border-burgundy/30 bg-transparent text-burgundy hover:bg-cream-deep'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? 'border-burgundy bg-burgundy text-cream'
                    : 'border-burgundy/30 bg-transparent text-burgundy hover:bg-cream-deep'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] space-y-14 px-5 sm:px-8 lg:px-12">
          {visibleCategories.map((category) => (
            <Reveal key={category.id}>
              <div className="grid gap-8 border-b border-burgundy/20 pb-12 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-burgundy">
                    Category {category.index}
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-medium uppercase tracking-wide text-ink sm:text-4xl">
                    {category.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{category.summary}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                  {category.items.map((item, idx) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.4, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                      whileHover={{ y: -2 }}
                      className="group flex items-start gap-4 border border-burgundy/25 bg-cream-soft p-5 transition-colors hover:border-burgundy hover:bg-burgundy hover:text-cream"
                    >
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-burgundy/25 bg-cream text-burgundy transition-colors group-hover:border-cream/30 group-hover:bg-cream group-hover:text-burgundy">
                        <SkillGlyph icon={item.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-semibold uppercase tracking-wide">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted transition-colors group-hover:text-cream-muted">
                          {item.note}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Core Concepts strip */}
      <section className="on-burgundy bg-burgundy py-16 text-cream sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream-muted">
                Engineering Foundations
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium uppercase tracking-wide text-cream">
                Core Concepts
              </h2>
            </div>
            <EditorialLinkButton to="/projects" variant="inverse">
              See Them In Projects
              <ArrowRight className="h-4 w-4" />
            </EditorialLinkButton>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_CONCEPTS.map((concept) => (
              <div
                key={concept}
                className="border border-cream/25 bg-burgundy-dark/45 px-5 py-4 font-mono text-xs uppercase tracking-[0.12em] text-cream"
              >
                {concept}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
