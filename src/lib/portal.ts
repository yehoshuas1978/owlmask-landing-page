import { normalizePortalOrigin } from '@/lib/catalog';

const PRODUCTION_PORTAL_ORIGIN = 'https://app.owltable.net';

export const portalApiOrigin = normalizePortalOrigin(process.env.NEXT_PUBLIC_PORTAL_URL);

export const portalOrigin =
  normalizePortalOrigin(process.env.NEXT_PUBLIC_PORTAL_APP_URL) ?? PRODUCTION_PORTAL_ORIGIN;

export function portalUrl(path = ''): string {
  return `${portalOrigin}${path.startsWith('/') || path === '' ? path : `/${path}`}`;
}
