import type { PlanData, Shortlink } from './types/types';

export function createUrl(data: PlanData): string {
  const compressedPlan = compressJson(data);
  return `${window.location.origin}${window.location.pathname}?d=${compressedPlan}`;
}

export async function getShareLink(url: string, shortLink: Shortlink): Promise<Shortlink> {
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

  return await $fetch('/api/shorten', {
    method: 'POST',
    body,
  });
}
