import type { LinkTools } from '~/plugins/link-tools';

declare module '#app' {
  interface NuxtApp {
    $linkTools: LinkTools;
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $linkTools: LinkTools;
  }
}
