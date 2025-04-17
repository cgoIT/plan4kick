export const useAutoFocusFirstInput = () => {
  onMounted(() => {
    setTimeout(() => {
      const selector = 'input:not([type=hidden]):not([disabled]):not([readonly]), textarea, select';
      const firstInput = document.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(selector);
      if (firstInput) {
        firstInput.focus();
        if ('select' in firstInput) {
          firstInput.select();
        }
      }
    }, 0);
  });
};
