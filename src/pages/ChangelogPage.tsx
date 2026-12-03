import React from 'react';
import { ArrowLeft, Calendar, Download, ExternalLink, Sparkles } from 'lucide-react';
import { getChangelogReleases, type ChangelogSectionKind } from '@/lib/changelog';
import { OFFICIAL_LINKS } from '@/lib/release';
import { getRouteUrl } from '@/lib/assets';

const BADGE_CLASSES: Record<ChangelogSectionKind, string> = {
  Added: 'bg-[#103824] text-[#4ade80] border border-emerald-400/30',
  Changed: 'bg-[#2b2412] text-[#fde68a] border border-amber-300/30',
  Fixed: 'bg-[#132c2e] text-[#5eead4] border border-teal-300/30',
  Removed: 'bg-white/10 text-anime-cream/80 border border-white/15',
};

export const ChangelogPage: React.FC = () => {
  const releases = getChangelogReleases();

  return (
    <article className="mx-auto max-w-5xl px-4 sm:px-6 pt-32 pb-20 space-y-10">
      <nav aria-label="Breadcrumb" className="text-sm text-anime-cream/65 flex items-center gap-2">
        <a href={getRouteUrl('/')} className="hover:text-anime-cream underline underline-offset-4">
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-anime-cream font-semibold">
          Changelog
        </span>
      </nav>

      <header className="space-y-4">
        <h1
          className="font-extrabold tracking-tight text-anime-cream leading-tight"
          style={{ fontSize: 'clamp(2rem, 1.4rem + 2.4vw, 3.25rem)' }}
        >
          MKR Music Changelog &amp; Release History
        </h1>
        <p className="text-base sm:text-lg text-anime-cream/80 max-w-2xl">
          Every MKR Music Android update, new feature, improvement, and bug fix—newest release
          first, synced automatically from the official GitHub repository.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={OFFICIAL_LINKS.universalApkDownload}
            download={OFFICIAL_LINKS.universalApkName}
            className="clay-cookie-btn text-sm"
          >
            <Download size={16} aria-hidden="true" />
            <span>Download Latest APK</span>
          </a>
          <a
            href={OFFICIAL_LINKS.latestRelease}
            target="_blank"
            rel="noopener noreferrer"
            className="clay-cookie-secondary text-sm"
          >
            <span>GitHub Releases</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Jump Links */}
      {releases.length > 0 && (
        <nav aria-label="Version jump links" className="clay-card p-4 sm:p-5 space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-anime-green flex items-center gap-2">
            <Sparkles size={13} aria-hidden="true" />
            <span>Jump to version</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {releases.map((rel, idx) => (
              <a
                key={rel.slug}
                href={`#${rel.slug}`}
                aria-pressed={idx === 0}
                className="clay-cookie-chip text-xs font-mono text-anime-cream"
              >
                {rel.version}
              </a>
            ))}
          </div>
        </nav>
      )}

      {/* Timeline */}
      <div className="space-y-8">
        {releases.map((rel) => (
          <section
            key={rel.slug}
            id={rel.slug}
            aria-labelledby={`heading-${rel.slug}`}
            className="clay-card p-6 sm:p-8 space-y-6 scroll-mt-28"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <h2
                id={`heading-${rel.slug}`}
                className="text-2xl sm:text-3xl font-extrabold text-anime-cream"
              >
                {rel.version}
              </h2>
              {rel.date && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 font-mono text-xs text-anime-cream/75">
                  <Calendar size={13} className="text-anime-green" aria-hidden="true" />
                  <time dateTime={rel.date}>{rel.date}</time>
                </span>
              )}
            </div>

            <div className="space-y-6">
              {rel.sections.map((section) => (
                <div key={section.kind} className="space-y-3">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${BADGE_CLASSES[section.kind]}`}
                  >
                    {section.kind}
                  </span>

                  <ul className="space-y-2.5">
                    {section.items.map((item, i) => (
                      <li
                        key={`${section.kind}-${i}`}
                        className="rounded-2xl bg-black/25 border border-white/5 px-4 py-3 text-sm sm:text-base text-anime-cream/85 leading-relaxed"
                      >
                        <strong className="text-anime-cream">{item.title}</strong>
                        {item.detail ? ` — ${item.detail}` : ''}
                        {item.area && (
                          <span className="ml-2 inline-block rounded-full bg-white/5 px-2 py-0.5 font-mono text-[11px] text-anime-cream/60">
                            {item.area}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <nav className="pt-4 border-t border-white/10">
        <a href={getRouteUrl('/')} className="clay-cookie-secondary text-sm">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to MKR Music Home</span>
        </a>
      </nav>
    </article>
  );
};
