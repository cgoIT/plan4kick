import { computed, reactive } from 'vue';

const layoutConfig = reactive<{
  preset: string;
  primary: string;
  surface: string | null;
  darkTheme: boolean;
}>({
  preset: 'Aura',
  primary: 'emerald',
  surface: null,
  darkTheme: false,
});

const layoutState = reactive<{
  menuHoverActive: boolean;
}>({
  menuHoverActive: false,
});

export const useLayout = () => {
  const toggleDarkMode = () => {
    if (!document.startViewTransition) {
      executeDarkModeToggle();
      return;
    }

    document.startViewTransition(() => executeDarkModeToggle());
  };

  const executeDarkModeToggle = () => {
    layoutConfig.darkTheme = !layoutConfig.darkTheme;
    document.documentElement.classList.toggle('app-dark');
  };

  const isDarkTheme = computed(() => layoutConfig.darkTheme);

  const getPrimary = computed(() => layoutConfig.primary);

  const getSurface = computed(() => layoutConfig.surface);

  return {
    layoutConfig,
    layoutState,
    isDarkTheme,
    getPrimary,
    getSurface,
    toggleDarkMode,
  };
};
