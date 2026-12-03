import { sanitizeMarkdownText } from './changelog';

export interface PrivacyTableRow {
  permission: string;
  reason: string;
}

export interface PrivacySubsection {
  title: string;
  items: Array<{ label: string; text: string }>;
}

export interface PrivacySection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets: Array<{ label: string; text: string }>;
  subsections: PrivacySubsection[];
  tableRows: PrivacyTableRow[];
}

export interface PrivacyDocument {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: PrivacySection[];
}

function splitBoldBullet(raw: string): { label: string; text: string } {
  const body = raw.replace(/^[-*]\s+/, '').trim();
  const match = body.match(/^\*\*([^*]+)\*\*\s*(.*)$/);
  if (match) {
    return {
      label: sanitizeMarkdownText(match[1]).replace(/:$/, ''),
      text: sanitizeMarkdownText(match[2]).replace(/^:\s*/, ''),
    };
  }
  return { label: '', text: sanitizeMarkdownText(body) };
}

export function parseAndSanitizePrivacy(markdown: string): PrivacyDocument {
  const lines = markdown.split(/\r?\n/);
  let title = 'Privacy Policy for MKR Music';
  let lastUpdated = '';
  const introParts: string[] = [];
  const sections: PrivacySection[] = [];

  let currentSection: PrivacySection | null = null;
  let currentSub: PrivacySubsection | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line === '---') continue;

    if (line.startsWith('# ')) {
      title = sanitizeMarkdownText(line.slice(2));
      continue;
    }

    const updatedMatch = line.match(/^\*\*Last Updated:\*\*\s*(.+)$/i);
    if (updatedMatch && !currentSection) {
      lastUpdated = sanitizeMarkdownText(updatedMatch[1]);
      continue;
    }

    if (line.startsWith('## ')) {
      const secTitle = sanitizeMarkdownText(line.slice(3));
      currentSection = {
        id: secTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        title: secTitle,
        paragraphs: [],
        bullets: [],
        subsections: [],
        tableRows: [],
      };
      sections.push(currentSection);
      currentSub = null;
      continue;
    }

    if (line.startsWith('### ') && currentSection) {
      currentSub = {
        title: sanitizeMarkdownText(line.slice(4)),
        items: [],
      };
      currentSection.subsections.push(currentSub);
      continue;
    }

    if (line.startsWith('|') && currentSection) {
      if (/^\|\s*-+/.test(line) || /\|\s*Permission\s*\|/i.test(line)) continue;
      const cells = line
        .split('|')
        .map((c) => sanitizeMarkdownText(c))
        .filter(Boolean);
      if (cells.length >= 2) {
        currentSection.tableRows.push({ permission: cells[0], reason: cells[1] });
      }
      continue;
    }

    if (/^[-*]\s+/.test(line) && currentSection) {
      const item = splitBoldBullet(line);
      if (currentSub) currentSub.items.push(item);
      else currentSection.bullets.push(item);
      continue;
    }

    const text = sanitizeMarkdownText(line);
    if (!text) continue;
    if (!currentSection) introParts.push(text);
    else currentSection.paragraphs.push(text);
  }

  return {
    title,
    lastUpdated,
    intro: introParts.join(' '),
    sections,
  };
}

declare const __MKR_PRIVACY__: PrivacyDocument | undefined;

export function getPrivacyDocument(): PrivacyDocument {
  if (typeof __MKR_PRIVACY__ !== 'undefined' && __MKR_PRIVACY__) {
    return __MKR_PRIVACY__;
  }
  return {
    title: 'Privacy Policy for MKR Music',
    lastUpdated: '',
    intro: '',
    sections: [],
  };
}
