import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { EditorialLinkButton } from '../components/Button';
import { SplitReveal } from '../components/MotionPrimitives';

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="404 — Page Not Found | Gopika - Portfolio"
        description="The requested page could not be found in Gopika S's portfolio."
      />
      <section className="paper-grain flex min-h-[70svh] items-center bg-cream py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-burgundy">
            Error / Missing Route
          </p>
          <SplitReveal
            as="h1"
            text="404"
            immediate
            stagger={0.08}
            className="mt-2 font-poster text-[clamp(6rem,20vw,14rem)] leading-[0.86] text-burgundy"
          />
          <p className="mt-4 max-w-lg font-serif text-2xl italic text-ink sm:text-3xl">
            That page is not in this edition.
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
            The link may have moved or been mistyped. Head back to the cover or browse the project
            directory.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <EditorialLinkButton to="/" variant="primary">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </EditorialLinkButton>
            <EditorialLinkButton to="/projects" variant="outline">
              Browse Projects
              <ArrowRight className="h-4 w-4" />
            </EditorialLinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
