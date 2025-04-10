import { Settings } from 'luxon';
import globalDeMessages from '~/i18n/locales/de.json';
import { defineI18nConfig } from '#i18n';

Settings.defaultLocale = 'de';

export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'de',
  fallbackLocale: 'de',
  messages: {
    /**
     * To make all bounded-context locales of a specific language globally available
     * we have to included them in the specific language object.
     */
    de: {
      ...globalDeMessages,
    },
  },
  missingWarn: false,
  fallbackWarn: false,
  warnHtmlMessage: true,
  silentFallbackWarn: false,
  silentTranslationWarn: false,
  numberFormats: {
    de: {
      currency: {
        style: 'currency',
        currency: 'EUR',
        currencyDisplay: 'code',
        notation: 'standard',
      },
      threeDecimalDigits: {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3,
      },
      percentThreeDecimals: {
        style: 'percent',
        minimumFractionDigits: 3,
        maximumFractionDigits: 3,
        useGrouping: false,
      },
    },
  },
  datetimeFormats: {
    de: {
      long: {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      },
    },
  },
}));
