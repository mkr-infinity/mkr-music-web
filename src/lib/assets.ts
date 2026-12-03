import React from 'react';
import type { AppRoute } from './seo-data';

export function getBasePath(): string {
  const base = import.meta.env.BASE_URL || './';
  return base.endsWith('/') ? base : `${base}/`;
}

export function getAssetUrl(path: string): string {
  const clean = path.replace(/^\/+/, '');
  return `${getBasePath()}${clean}`;
}

export function getRouteUrl(route: AppRoute): string {
  const base = getBasePath();
  if (route === '/') return base;
  return `${base}${route.replace(/^\/+/, '')}`;
}

export function getChangelogVersionUrl(slug: string): string {
  return `${getBasePath()}changelog/${slug}/`;
}

export function resolveRouteFromPath(pathname: string): { route: AppRoute; versionSlug?: string } {
  const base = getBasePath();
  let rel = pathname;
  if (base !== '/' && base !== './' && rel.startsWith(base.slice(0, -1))) {
    rel = rel.slice(base.length - 1);
  }
  const clean = `/${rel.replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/');
  if (clean === '/' || clean === '/index.html/') return { route: '/' };
  if (clean === '/install/' || clean === '/install/index.html/') return { route: '/install/' };
  if (clean === '/features/' || clean === '/features/index.html/') return { route: '/features/' };
  if (clean === '/offline-music-player/' || clean === '/offline-music-player/index.html/') {
    return { route: '/offline-music-player/' };
  }
  if (clean === '/changelog/' || clean === '/changelog/index.html/') return { route: '/changelog/' };
  const changelogVer = clean.match(/^\/changelog\/([^/]+)\/(?:index\.html\/)?$/);
  if (changelogVer) {
    return { route: '/changelog/', versionSlug: changelogVer[1] };
  }
  if (clean === '/about/' || clean === '/about/index.html/') return { route: '/about/' };
  if (clean === '/privacy/' || clean === '/privacy/index.html/') return { route: '/privacy/' };
  return { route: '/404/' };
}

export function normalizeRoute(pathname: string): AppRoute {
  return resolveRouteFromPath(pathname).route;
}

export const APP_LOGO = getAssetUrl('favicon.jpg');

export function handleLogoError(e: React.SyntheticEvent<HTMLImageElement, Event>) {
  const target = e.currentTarget;
  const attempt = Number(target.getAttribute('data-error-attempt') || 0);
  if (attempt === 0) {
    target.setAttribute('data-error-attempt', '1');
    target.src = getAssetUrl('assets/branding/mkr-music-logo.jpg');
  } else if (attempt === 1) {
    target.setAttribute('data-error-attempt', '2');
    target.src = './favicon.jpg';
  } else if (attempt === 2) {
    target.setAttribute('data-error-attempt', '3');
    target.src = './assets/branding/mkr-music-logo.jpg';
  }
}

export function handleScreenshotError(
  e: React.SyntheticEvent<HTMLImageElement, Event>,
  filename: string
) {
  const target = e.currentTarget;
  const attempt = Number(target.getAttribute('data-error-attempt') || 0);
  if (attempt === 0) {
    target.setAttribute('data-error-attempt', '1');
    target.src = `./assets/screenshots/${filename}`;
  } else if (attempt === 1) {
    target.setAttribute('data-error-attempt', '2');
    target.src = `assets/screenshots/${filename}`;
  }
}

export function handleDeveloperAvatarError(e: React.SyntheticEvent<HTMLImageElement, Event>) {
  const target = e.currentTarget;
  const attempt = Number(target.getAttribute('data-error-attempt') || 0);
  if (attempt === 0) {
    target.setAttribute('data-error-attempt', '1');
    target.src = getAssetUrl('assets/developer_avatar.png');
  } else if (attempt === 1) {
    target.setAttribute('data-error-attempt', '2');
    target.src = './assets/developer_avatar.png';
  } else if (attempt === 2) {
    target.setAttribute('data-error-attempt', '3');
    target.src = APP_LOGO;
  }
}
