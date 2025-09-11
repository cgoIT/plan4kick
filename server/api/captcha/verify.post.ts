import { verifySolution } from 'altcha-lib';
import type { H3Event } from 'h3';
import { readBody } from 'h3';

export default defineEventHandler(async (event: H3Event): Promise<boolean> => {
  const config = useRuntimeConfig();
  const hmacKey = config.altcha.hmacKey;

  const body = await readBody(event);
  const { payload } = body;

  logger.debug(`verifying captcha solution: ${JSON.stringify(payload)}`);
  const ok = await verifySolution(payload, hmacKey);
  logger.info(`Challenge valid?: ${ok}`);

  return ok;
});
