import type { ServiceWorkerRegistration } from 'workbox-window';

declare module 'nuxt/schema' {
  interface RuntimeNuxtHooks {
    'service-worker:registered': (info: { url: string; registration: ServiceWorkerRegistration }) => void;
    'service-worker:registration-failed': (info: { error: any }) => void;
    'service-worker:activated': (info: { url: string; registration: ServiceWorkerRegistration }) => void;
  }
}
