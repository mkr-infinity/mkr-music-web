import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import type { AppRoute } from './lib/seo-data';

export function render(route: AppRoute, versionSlug?: string): string {
  return renderToString(
    <React.StrictMode>
      <App route={route} versionSlug={versionSlug} />
    </React.StrictMode>
  );
}
