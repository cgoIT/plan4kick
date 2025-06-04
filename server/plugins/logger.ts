import logger from '~/utils/logger';

/**
 * This plugin replaces the default console logging functions
 * and logs some basic request and error events.
 */
export default defineNitroPlugin((nitroApp) => {
  // override console to use kibana ready log output
  console.debug = (message?: any, ...optionalParams: any[]): void => {
    logger.debug(message, ...optionalParams);
  };
  console.trace = (message?: any, ...optionalParams: any[]): void => {
    logger.trace(message, ...optionalParams);
  };
  console.log = (message?: any, ...optionalParams: any[]): void => {
    logger.info(message, ...optionalParams);
  };
  console.info = (message?: any, ...optionalParams: any[]): void => {
    logger.info(message, ...optionalParams);
  };
  console.warn = (message?: any, ...optionalParams: any[]): void => {
    logger.warn(message, ...optionalParams);
  };
  console.error = (message?: any, ...optionalParams: any[]): void => {
    logger.error(message, ...optionalParams);
  };

  // Nitro hooks https://nuxt.com/docs/api/advanced/hooks#nitro-app-hooks-runtime-server-side
  nitroApp.hooks.hook('request', (event) => {
    logger.debug('Incoming request %s', event);
  });
  nitroApp.hooks.hook('error', async (error, { event }) => {
    logger.error(
      { error },
      'Nitro request error: %s at %s. Event: %s',
      error.message,
      event?.path,
      event,
    );
  });

  // This logs fatal crashes for nodejs environments

  // https://stackoverflow.com/questions/40867345/catch-all-uncaughtexception-for-node-js-app/40867544
  process.on('uncaughtException', (err) => {
    logger.fatal('Uncaught Exception: %s', err);

    process.exit(1);
  });

  process.on('unhandledRejection', (reason) => {
    logger.fatal('Unhandled Rejection: %s', reason);
  });

  logger.debug('✅ initialized nitro logger plugin');
});
