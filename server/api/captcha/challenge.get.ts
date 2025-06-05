import { createChallenge } from 'altcha-lib';
import logger from '~/utils/logger';

export default defineEventHandler(async () => {
  const config = useRuntimeConfig();
  const hmacKey = config.altcha.hmacKey;

  logger.debug('Creating captcha challenge');
  const challenge = await createChallenge({ hmacKey });
  logger.info(`Challenge created: ${JSON.stringify(challenge)}`);

  return challenge;
});
