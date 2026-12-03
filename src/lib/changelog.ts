export type ChangelogSectionKind = 'Added' | 'Changed' | 'Fixed' | 'Removed';

export interface ChangelogItem {
  title: string;
  detail: string;
  area?: string;
}

export interface ChangelogSection {
  kind: ChangelogSectionKind;
  items: ChangelogItem[];
}

export interface ChangelogRelease {
  version: string;
  slug: string;
  date: string;
  sections: ChangelogSection[];
}

/**
 * Strips any embedded HTML tags, scripts, event handlers, and unsafe URLs
 * so changelog text is rendered purely as safe React text nodes.
 */
export function sanitizeMarkdownText(input: string): string {
  return input
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/on\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript\s*:/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseAndSanitizeChangelog(markdown: string): ChangelogRelease[] {
  const lines = markdown.split(/\r?\n/);
  const releases: ChangelogRelease[] = [];
  let currentRelease: ChangelogRelease | null = null;
  let currentSection: ChangelogSection | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const releaseMatch = line.match(/^##\s+\[?([^\]\s]+)\]?(?:\s*-\s*(\d{4}-\d{2}-\d{2}))?/);
    if (releaseMatch) {
      const version = sanitizeMarkdownText(releaseMatch[1]);
      const date = releaseMatch[2] || '';
      currentRelease = {
        version,
        slug: version.toLowerCase().replace(/[^a-z0-9.-]+/g, '-'),
        date,
        sections: [],
      };
      releases.push(currentRelease);
      currentSection = null;
      continue;
    }

    const sectionMatch = line.match(/^###\s+(?:(Added|Changed|Fixed|Removed)\b|(.+))/i);
    if (sectionMatch && currentRelease) {
      const rawKind = sectionMatch[1];
      const kind = rawKind
        ? ((rawKind.charAt(0).toUpperCase() + rawKind.slice(1).toLowerCase()) as ChangelogSectionKind)
        : 'Added';
      currentSection = { kind, items: [] };
      currentRelease.sections.push(currentSection);
      continue;
    }

    if (/^[-*]\s+/.test(line) && currentRelease) {
      if (!currentSection) {
        currentSection = { kind: 'Changed', items: [] };
        currentRelease.sections.push(currentSection);
      }
      const body = line.replace(/^[-*]\s+/, '');
      const boldMatch = body.match(/^\*\*([^*]+)\*\*\s*(?:[—–-]\s*)?(.*)$/);
      let title = '';
      let rest = body;
      if (boldMatch) {
        title = sanitizeMarkdownText(boldMatch[1]);
        rest = boldMatch[2];
      }

      let area: string | undefined;
      const areaMatch = rest.match(/·\s*\*([^*]+)\*\s*$/);
      if (areaMatch) {
        area = sanitizeMarkdownText(areaMatch[1]);
        rest = rest.slice(0, areaMatch.index).trim();
      }

      const detail = sanitizeMarkdownText(rest);
      if (title || detail) {
        currentSection.items.push({
          title: title || detail,
          detail: title ? detail : '',
          area,
        });
      }
    }
  }

  return releases;
}

declare const __MKR_CHANGELOG__: ChangelogRelease[] | undefined;

export function getChangelogReleases(): ChangelogRelease[] {
  if (typeof __MKR_CHANGELOG__ !== 'undefined' && Array.isArray(__MKR_CHANGELOG__)) {
    return __MKR_CHANGELOG__;
  }
  return [];
}
