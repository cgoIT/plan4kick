import Kutt from 'kutt';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { targetUrl } = body;

  if (!targetUrl) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing target URL',
    });
  }

  const config = useRuntimeConfig();
  const url = config.kutt.apiUrl;
  const key = config.kutt.apiKey;
  const kutt = new Kutt();
  kutt
    .set('api', url) // API base url
    .set('key', key) // API key
    .set('timeout', 1e4); // Request timeout

  try {
    return await kutt.links().create({
      target: targetUrl,
      reuse: false,
    });
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  catch (error: any) {
    console.error('Error creating short link:', error);

    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to create short link',
      data: error.message,
    });
  }
});
