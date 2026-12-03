import React from 'react';
import { ArrowLeft, Database, ExternalLink, FileText, Globe, Lock, ShieldCheck } from 'lucide-react';
import { getBasePath, getRouteUrl } from '@/lib/assets';
import { getPrivacyDocument } from '@/lib/privacy';
import { OFFICIAL_LINKS } from '@/lib/release';
import { GithubIcon, InstagramIcon, TelegramIcon } from '@/components/BrandIcons';

const SECTION_ICONS = [ShieldCheck, Database, Lock, FileText, Globe];

export const PrivacyPage: React.FC = () => {
  const doc = getPrivacyDocument();

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 pt-32 pb-20 space-y-8">
      <nav aria-label="Breadcrumb" className="text-sm text-anime-cream/65 flex items-center gap-2">
        <a href={getRouteUrl('/')} className="hover:text-anime-cream underline underline-offset-4">
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-anime-cream font-semibold">
          Privacy Policy
        </span>
      </nav>

      <header className="space-y-4">
        <h1
          className="font-extrabold tracking-tight text-anime-cream leading-tight"
          style={{ fontSize: 'clamp(2rem, 1.4rem + 2.4vw, 3.25rem)' }}
        >
          {doc.title}
        </h1>
        {doc.intro && (
          <p className="text-base sm:text-lg text-anime-cream/80 max-w-2xl leading-relaxed">
            {doc.intro}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-anime-cream/70">
          {doc.lastUpdated && (
            <span>
              Last Updated: <time dateTime={doc.lastUpdated} className="text-anime-green">{doc.lastUpdated}</time>
            </span>
          )}
          <a
            href={`${getBasePath()}privacy.md`}
            className="inline-flex items-center gap-1.5 text-anime-cream/85 hover:text-anime-green underline underline-offset-4 transition-colors"
          >
            <FileText size={13} aria-hidden="true" />
            <span>View Raw PRIVACY.md</span>
          </a>
        </div>
      </header>

      {/* Structured Sections from PRIVACY.md */}
      <div className="space-y-6">
        {doc.sections.map((sec, idx) => {
          const Icon = SECTION_ICONS[idx % SECTION_ICONS.length];
          const cardClass = idx === 0 ? 'clay-emerald' : 'clay-card';
          const isContactSection = /community|contact/i.test(sec.title);

          return (
            <section
              key={sec.id}
              id={sec.id}
              aria-labelledby={`heading-${sec.id}`}
              className={`${cardClass} p-6 sm:p-8 space-y-4 scroll-mt-28`}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-anime-green/15 text-anime-green">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h2 id={`heading-${sec.id}`} className="text-xl sm:text-2xl font-extrabold text-anime-cream">
                  {sec.title}
                </h2>
              </div>

              {sec.paragraphs.map((p, i) => (
                <p key={i} className="text-sm sm:text-base text-anime-cream/80 leading-relaxed">
                  {p}
                </p>
              ))}

              {isContactSection ? (
                <div className="space-y-4 pt-1">
                  <p className="text-sm sm:text-base text-anime-cream/85">
                    Maintained by <strong className="text-anime-cream">Mohammad Kaif Raja</strong>{' '}
                    (<span className="font-mono text-anime-green">@mkr-infinity</span>). Reach out
                    or inspect the project using the official channels below:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={OFFICIAL_LINKS.issues}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="clay-cookie-btn text-xs sm:text-sm"
                      style={{ padding: '0.75rem 1.375rem' }}
                    >
                      <GithubIcon size={16} />
                      <span>GitHub Issues</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                    <a
                      href={OFFICIAL_LINKS.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="clay-cookie-secondary text-xs sm:text-sm"
                      style={{ padding: '0.75rem 1.25rem' }}
                    >
                      <TelegramIcon size={15} />
                      <span>Telegram</span>
                    </a>
                    <a
                      href={OFFICIAL_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="clay-cookie-secondary text-xs sm:text-sm"
                      style={{ padding: '0.75rem 1.25rem' }}
                    >
                      <InstagramIcon size={15} />
                      <span>Instagram</span>
                    </a>
                    <a
                      href={OFFICIAL_LINKS.devWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="clay-cookie-secondary text-xs sm:text-sm"
                      style={{ padding: '0.75rem 1.25rem' }}
                    >
                      <Globe size={15} className="text-anime-yellow" aria-hidden="true" />
                      <span>Developer Website</span>
                    </a>
                  </div>
                  <p className="text-xs text-anime-cream/65 pt-1">
                    MKR Music is an independent open-source project and is not affiliated with
                    Spotify, YouTube, or Google.
                  </p>
                </div>
              ) : (
                sec.bullets.length > 0 && (
                  <ul className="space-y-2.5">
                    {sec.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="rounded-2xl bg-black/25 border border-white/5 px-4 py-3 text-sm sm:text-base text-anime-cream/85 leading-relaxed"
                      >
                        {b.label && <strong className="text-anime-cream">{b.label}: </strong>}
                        <span>{b.text}</span>
                      </li>
                    ))}
                  </ul>
                )
              )}

              {sec.subsections.map((sub) => (
                <div key={sub.title} className="pt-2 space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-anime-yellow">
                    {sub.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {sub.items.map((item, i) => (
                      <li
                        key={i}
                        className="rounded-2xl bg-black/25 border border-white/5 px-4 py-3 text-sm sm:text-base text-anime-cream/85 leading-relaxed"
                      >
                        {item.label && <strong className="text-anime-cream">{item.label}: </strong>}
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {sec.tableRows.length > 0 && (
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/25">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-xs font-mono uppercase text-anime-green">
                        <th scope="col" className="px-4 py-3">Permission</th>
                        <th scope="col" className="px-4 py-3">Why MKR Music Needs It</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {sec.tableRows.map((row) => (
                        <tr key={row.permission}>
                          <td className="px-4 py-3 font-bold text-anime-cream align-top">
                            {row.permission}
                          </td>
                          <td className="px-4 py-3 text-anime-cream/80 leading-relaxed">
                            {row.reason}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          );
        })}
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
