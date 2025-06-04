import { createChallenge } from 'altcha-lib';

export default defineEventHandler(async () => {
  const config = useRuntimeConfig();
  const hmacKey = config.altcha.hmacKey;
  const log = logger.child({ logger: 'captcha.challenge' });

  log.debug('Creating captcha challenge');
  const challenge = await createChallenge({ hmacKey });
  log.info(`Challenge created: ${challenge}`);

  return challenge;
});
