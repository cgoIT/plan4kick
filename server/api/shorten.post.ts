import Kutt from 'kutt';
import type { H3Event } from 'h3';
import { defineEventHandler, readBody } from 'h3';
import type { Shortlink } from '~/utils/types/types';

export default defineEventHandler(async (event: H3Event): Promise<Shortlink> => {
  const body = await readBody(event);
  const { id, address, targetUrl } = body;

  console.log(`Shorten link: id=${id}, address=${address}, targetUrl=${targetUrl}`);

  if (!targetUrl) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing target URL',
    });
  }

  const config = useRuntimeConfig();
  const url = config.kutt.apiUrl;
  const key = config.kutt.apiKey;
  const expireIn = config.kutt.expireIn || '60 days';

  console.log(`Using Kutt API at ${url} with key ${key} and expireIn ${expireIn}`);

  const kutt = new Kutt();
  kutt
    .set('api', url) // API base url
    .set('key', key) // API key
    .set('timeout', 1e4); // Request timeout

  try {
    if (id != null && address != null) {
      const ret = await kutt.links().update(id, {
        address: address,
        target: targetUrl,
        expire_in: expireIn,
      });

      return {
        id: ret.id,
        address: ret.address,
        link: ret.link,
      };
    }

    const ret = await kutt.links().create({
      target: targetUrl,
      expire_in: expireIn,
      reuse: true,
    });

    return {
      id: ret.id,
      address: ret.address,
      link: ret.link,
    };
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  catch (error: any) {
    console.error('Error creating/updating short link:', error);

    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to create or update short link',
      data: error.message,
    });
  }
});
