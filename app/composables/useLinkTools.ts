import type { Shortlink } from '~/types/short-link';
import type { PlanData } from '~/types/generator';

const { compressJson } = useCompress();
const { $csrfFetch } = useNuxtApp();

async function shortenUrl(url: string, shortLink?: Shortlink): Promise<Shortlink> {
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

  return await $csrfFetch('/api/shortlink/shorten', {
    method: 'POST',
    body,
  });
}

export const useLinkTools = () => {
  function createUrl(data: PlanData): string {
    const compressedPlan = compressJson(data);
    return `${window.location.origin}${window.location.pathname}?d=${compressedPlan}`;
  }

  async function getShareLink(url: string, shortLink: Shortlink): Promise<Shortlink> {
    try {
      return await shortenUrl(url, shortLink);
    }
    catch (error) {
      console.error('Error while shortening URL:', error);
    }

    // If shortening fails, return a Shortlink object representing the url as a fallback
    return {
      link: url,
    };
  }

  return {
    createUrl,
    getShareLink,
  };
};
