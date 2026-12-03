export const OFFICIAL_LINKS = {
  androidRepo: 'https://github.com/mkr-infinity/mkr-music',
  devGitHub: 'https://github.com/mkr-infinity',
  latestRelease: 'https://github.com/mkr-infinity/mkr-music/releases/latest',
  instagram: 'https://www.instagram.com/mkr_infinity',
  telegram: 'https://t.me/mkr_infinity',
  devWebsite: 'https://mkr-infinity.github.io',
  buyMeACoffee: 'https://buymeacoffee.com/mkr_infinity',
  upiId: 'mkr-infinity@ybl',
  universalApkName: 'mkr-music-universal.apk',
  universalApkDownload: 'https://github.com/mkr-infinity/mkr-music/releases/latest/download/mkr-music-universal.apk',
  license: 'https://github.com/mkr-infinity/mkr-music/blob/main/LICENSE',
  issues: 'https://github.com/mkr-infinity/mkr-music/issues',
};

export interface ReleaseInfo {
  version: string;
  sizeBytes: number;
  sizeLabel: string;
  publishedAt: string;
}

export const FALLBACK_RELEASE: ReleaseInfo = {
  version: 'v2.0.0',
  sizeBytes: 20773294,
  sizeLabel: '19.8 MB',
  publishedAt: '2026-11-25',
};

declare const __MKR_RELEASE__: ReleaseInfo | undefined;

export function getLatestRelease(): ReleaseInfo {
  if (typeof __MKR_RELEASE__ !== 'undefined' && __MKR_RELEASE__) {
    return __MKR_RELEASE__;
  }
  return FALLBACK_RELEASE;
}
