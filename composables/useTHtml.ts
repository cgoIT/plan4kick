import { type NamedValue, useI18n } from 'vue-i18n';
import he from 'he';

export const useTHtml = () => {
  const { t } = useI18n();

  return (key: string, values?: NamedValue): string => {
    return he.decode(t(key, values ?? {}));
  };
};
