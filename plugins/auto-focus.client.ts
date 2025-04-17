export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();
  const enabled = config.public.autoFocusFirstInput ?? true;

  if (!enabled) return;

  if (import.meta.client) {
    onMounted(() => {
      const { useAutoFocusFirstInput } = useAutoFocusComposable();
      useAutoFocusFirstInput();
    });
  }
});

// Hilfsfunktion um das Composable dynamisch zu importieren
function useAutoFocusComposable() {
  return {
    useAutoFocusFirstInput: () =>
      import('~/composables/useAutoFocusFirstInput').then(mod => mod.useAutoFocusFirstInput()),
  };
}
