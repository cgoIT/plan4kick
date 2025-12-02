import { defineNuxtPlugin } from '#app';
import type { $Fetch } from 'ofetch';
import type { PlanData } from '~/types/generator';
import type { Shortlink } from '~/types/short-link';

export interface LinkTools {
  createUrl: (data: PlanData) => string;
  getShareLink: (url: string, shortLink: Shortlink) => Promise<Shortlink>;
}

export default defineNuxtPlugin((nuxtApp) => {
  const createUrl = (data: PlanData) => {
    const { compressJson } = useCompress();
    const compressedPlan = compressJson(data);
    return `${window.location.origin}${window.location.pathname}?d=${compressedPlan}`;
  };

  const getShareLink = async (url: string, shortLink: Shortlink): Promise<Shortlink> => {
    const body: {
      targetUrl: string;
      id?: string;
      address?: string;
    } = {
      targetUrl: url,
    };

    if (shortLink) {
      body.id = shortLink.id;
      body.address = shortLink.address;
    }

    try {
      const $csrfFetch: $Fetch = nuxtApp.$csrfFetch as $Fetch;
      return await $csrfFetch('/api/shortlink/shorten', {
        method: 'POST',
        body,
      });
    }
    catch (error) {
      console.error('Error while shortening URL:', error);
      return { link: url };
    }
  };

  const linkTools: LinkTools = { createUrl, getShareLink };
  nuxtApp.provide('linkTools', linkTools);
});
