import pino from 'pino';

let logLevel = process.env.LOG_LEVEL ?? 'debug';
if (import.meta.client) {
  logLevel = 'silent'; // disable console logs for browser
}

const isDev = process.env.NODE_ENV !== 'production';

const localDevelopmentOptions = {
  level: logLevel,
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
    },
  },
};

const prodOptions = {
  level: logLevel,
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: false,
    },
  },
};

const logger = pino(isDev
  ? localDevelopmentOptions
  : prodOptions);

export default logger;
