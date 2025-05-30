export const useAppVersion = () => {
  const config = useRuntimeConfig();
  return config.public.appVersion || 'dev';
};
