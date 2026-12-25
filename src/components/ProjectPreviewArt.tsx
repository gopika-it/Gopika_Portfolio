import type { ProjectItem } from '../data/projects';

interface ProjectPreviewArtProps {
  project: ProjectItem;
  aspect?: 'card' | 'hero';
  className?: string;
}

/**
 * Editorial schematic/blueprint preview plates styled strictly in the portfolio palette.
 * Clearly labeled as conceptual previews rather than fake product screenshots.
 */
export function ProjectPreviewArt({
  project,
  aspect = 'card',
  className = '',
}: ProjectPreviewArtProps) {
  if (project.image) {
    const isCover = project.imageFit === 'cover';
    return (
      <div
        className={`relative flex flex-col overflow-hidden border border-burgundy/25 bg-cream-soft ${
          aspect === 'hero' ? 'aspect-[16/9]' : 'aspect-[4/3]'
        } ${className}`}
      >
        <div className="flex items-center justify-between border-b border-burgundy/20 bg-cream-soft px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-burgundy">
          <span>Plate {project.number}</span>
          <span>
            {project.ownership === 'collaborative'
              ? 'Collaborative'
              : project.ownership === 'experiment'
                ? 'GitHub Repo'
                : 'Individual'}
          </span>
        </div>
        <div
          className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden ${
            isCover ? 'bg-burgundy-dark p-0' : 'bg-[#fafaf8] p-4 sm:p-6'
          }`}
        >
          <img
            src={project.image}
            alt={project.imageAlt ?? `${project.title} preview`}
            loading="lazy"
            className={
              isCover
                ? 'h-full w-full object-cover'
                : 'max-h-full max-w-full object-contain'
            }
          />
        </div>
        <div className="flex items-center justify-between border-t border-burgundy/20 bg-cream-soft px-4 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
          <span>Project Visual</span>
          <span>{project.technologies.slice(0, 2).join(' / ')}</span>
        </div>
      </div>
    );
  }

  const isDark =
    project.previewVariant === 'recall' ||
    project.previewVariant === 'xoxo' ||
    project.previewVariant === 'facility360' ||
    project.previewVariant === 'agrivet' ||
    project.previewVariant === 'waterscope';

  const bgClass = isDark
    ? 'bg-burgundy text-cream border-burgundy-dark'
    : 'bg-cream-deep text-burgundy border-burgundy/25';

  const lineClass = isDark ? 'border-cream/20' : 'border-burgundy/20';
  const mutedClass = isDark ? 'text-cream/65' : 'text-burgundy/70';

  return (
    <div
      className={`relative overflow-hidden border ${bgClass} ${
        aspect === 'hero' ? 'aspect-[16/9]' : 'aspect-[4/3]'
      } ${className}`}
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 opacity-30 ${
          isDark
            ? 'bg-[linear-gradient(to_right,rgba(241,235,217,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(241,235,217,0.14)_1px,transparent_1px)]'
            : 'bg-[linear-gradient(to_right,rgba(74,13,14,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(74,13,14,0.12)_1px,transparent_1px)]'
        } bg-[size:36px_36px]`}
      />

      {/* Top plate strip */}
      <div
        className={`relative z-10 flex items-center justify-between border-b px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] ${lineClass} ${mutedClass}`}
      >
        <span>Plate {project.number}</span>
        <span>
          {project.ownership === 'collaborative'
            ? 'Collaborative'
            : project.ownership === 'experiment'
              ? 'GitHub Repo'
              : 'Individual'}
        </span>
      </div>

      {/* Bespoke schematic center motif */}
      <div className="relative z-10 flex h-[calc(100%-70px)] w-full flex-col items-center justify-center p-6">
        {project.previewVariant === 'recall' && (
          <div className="grid w-full max-w-md grid-cols-3 gap-3 text-left">
            <div className="col-span-2 border border-cream/35 bg-burgundy-dark/65 p-4">
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-cream/60">
                Knowledge Graph · pgvector
              </div>
              <div className="mt-2 font-display text-2xl font-semibold tracking-wide text-cream">
                RECALL
              </div>
              <div className="mt-1 font-serif text-xs italic text-cream/80">
                Everything You Learn, Connected.
              </div>
              <div className="mt-3 flex gap-1.5">
                <span className="h-1.5 w-10 bg-cream/80" />
                <span className="h-1.5 w-6 bg-cream/40" />
                <span className="h-1.5 w-14 bg-cream/25" />
              </div>
            </div>
            <div className="flex flex-col justify-between gap-2">
              <div className="border border-cream/30 bg-cream/10 p-2.5 font-mono text-[9px] uppercase tracking-wider">
                Summaries
              </div>
              <div className="border border-cream/30 bg-cream/10 p-2.5 font-mono text-[9px] uppercase tracking-wider">
                AI Tutor
              </div>
              <div className="border border-cream/30 bg-cream p-2.5 font-mono text-[9px] font-medium uppercase tracking-wider text-burgundy">
                Quizzes
              </div>
            </div>
          </div>
        )}

        {project.previewVariant === 'student' && (
          <div className="w-full max-w-sm border border-burgundy/40 bg-cream-soft p-4 shadow-none">
            <div className="mb-3 flex items-center justify-between border-b border-burgundy/20 pb-2 font-mono text-[9px] uppercase tracking-widest text-burgundy">
              <span>/api/students</span>
              <span>PostgreSQL</span>
            </div>
            <div className="space-y-2">
              {['CREATE · POST', 'READ · GET', 'UPDATE · PUT', 'DELETE · DEL'].map((row, i) => (
                <div
                  key={row}
                  className="flex items-center justify-between border border-burgundy/20 px-3 py-1.5 font-mono text-[10px]"
                >
                  <span className="text-ink">{row}</span>
                  <span className="text-burgundy/60">0{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.previewVariant === 'xoxo' && (
          <div className="grid grid-cols-3 gap-2">
            {['X', 'O', 'X', '', 'X', 'O', 'O', '', 'X'].map((cell, idx) => (
              <div
                key={idx}
                className={`flex h-14 w-14 items-center justify-center border font-display text-2xl font-bold transition-transform duration-300 ${
                  idx === 0 || idx === 4 || idx === 8
                    ? 'border-cream bg-cream text-burgundy'
                    : 'border-cream/35 bg-burgundy-dark/40 text-cream'
                }`}
              >
                {cell}
              </div>
            ))}
          </div>
        )}

        {project.previewVariant === 'drug' && (
          <div className="flex w-full max-w-sm flex-col items-center gap-3">
            <div className="flex w-full items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
              <span className="border border-burgundy/40 bg-cream-soft px-3 py-2">Image Input</span>
              <span className="h-px flex-1 bg-burgundy/40" />
              <span className="border border-burgundy bg-burgundy px-3 py-2 text-cream">model.h5</span>
              <span className="h-px flex-1 bg-burgundy/40" />
              <span className="border border-burgundy/40 bg-cream-soft px-3 py-2">Class</span>
            </div>
            <div className="font-serif text-lg italic text-burgundy">
              Drug vs. Non-Drug Binary Pipeline
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink-muted">
              Educational ML Experiment · TensorFlow / Keras
            </div>
          </div>
        )}

        {project.previewVariant === 'currency' && (
          <div className="w-full max-w-xs border border-burgundy/35 bg-cream-soft p-5 text-center">
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-muted">
              open.er-api.com/v6/latest
            </div>
            <div className="my-4 flex items-center justify-center gap-4 font-display text-4xl font-bold text-burgundy">
              <span>USD</span>
              <span className="font-serif text-2xl italic font-normal">→</span>
              <span>INR</span>
            </div>
            <div className="h-px w-full bg-burgundy/20" />
            <div className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-ink-muted">
              Live Rate Conversion · Async JS
            </div>
          </div>
        )}

        {project.previewVariant === 'facility360' && (
          <div className="w-full max-w-sm">
            <div className="mb-3 text-center font-mono text-[9px] uppercase tracking-[0.22em] text-cream/70">
              Supervisor Role Architecture
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {['MEP', 'HK', 'SEC'].map((dept, i) => (
                <div
                  key={dept}
                  className={`border p-4 text-center ${
                    i === 0 ? 'border-cream bg-cream text-burgundy' : 'border-cream/35 bg-burgundy-dark/50 text-cream'
                  }`}
                >
                  <div className="font-display text-2xl font-bold">{dept}</div>
                  <div className="mt-1 font-mono text-[8px] uppercase tracking-widest opacity-80">
                    {i === 0 ? 'Systems' : i === 1 ? 'Housekeep.' : 'Security'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.previewVariant === 'vinaa' && (
          <div className="w-full max-w-xs border border-burgundy/35 bg-cream-soft p-5">
            <div className="font-display text-3xl font-bold tracking-tight text-burgundy">
              VINAA
            </div>
            <div className="mt-3 space-y-2">
              {['Complaint Queue', 'Dashboard Interface', 'Layer Integration'].map((item) => (
                <div key={item} className="flex items-center gap-2 font-mono text-[10px] text-ink">
                  <span className="h-2 w-2 bg-burgundy" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.previewVariant === 'agrivet' && (
          <div className="w-full max-w-sm text-center">
            <div className="font-serif text-3xl italic font-bold text-cream">AgriVet AI</div>
            <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-cream/70">
              Voice-Assisted Livestock Records
            </div>
            <div className="mt-4 flex justify-center gap-2">
              {['தமிழ்', 'English', 'हिन्दी'].map((lang) => (
                <span
                  key={lang}
                  className="border border-cream/40 bg-burgundy-dark/60 px-3 py-1.5 text-xs font-medium text-cream"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        )}

        {project.previewVariant === 'hackmate' && (
          <div className="grid w-full max-w-sm grid-cols-2 gap-2.5">
            {['01 Analyze', '02 Solve', '03 Stack', '04 Pitch'].map((stage, idx) => (
              <div
                key={stage}
                className={`border p-3 font-mono text-[10px] uppercase tracking-wider ${
                  idx === 0
                    ? 'border-burgundy bg-burgundy text-cream'
                    : 'border-burgundy/30 bg-cream-soft text-burgundy'
                }`}
              >
                {stage}
              </div>
            ))}
          </div>
        )}

        {project.previewVariant === 'waterscope' && (
          <div className="relative flex w-full max-w-xs flex-col items-center">
            <svg
              viewBox="0 0 240 120"
              className="w-full max-w-[240px] stroke-cream/70 fill-none"
              strokeWidth="1.2"
              aria-hidden="true"
            >
              <path d="M10 95 C 50 40, 100 110, 140 50 C 170 15, 200 70, 230 30" />
              <path d="M10 110 C 60 65, 110 120, 155 68 C 185 38, 210 82, 235 48" strokeOpacity="0.45" />
              <circle cx="140" cy="50" r="5" className="fill-cream" />
              <circle cx="62" cy="70" r="3" className="fill-cream/70" />
              <circle cx="194" cy="49" r="3" className="fill-cream/70" />
            </svg>
            <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-cream/75">
              Watershed Geospatial Concept · Leaflet
            </div>
          </div>
        )}
      </div>

      {/* Bottom caption strip */}
      <div
        className={`relative z-10 flex items-center justify-between border-t px-4 py-2 font-mono text-[9px] uppercase tracking-[0.14em] ${lineClass} ${mutedClass}`}
      >
        <span>Schematic Preview Plate</span>
        <span>{project.technologies.slice(0, 2).join(' / ')}</span>
      </div>
    </div>
  );
}
