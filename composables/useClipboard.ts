export const useClipboard = () => {
  async function copyToClipboard(url: string): Promise<boolean | Error> {
    try {
      await navigator.clipboard.writeText(url);
    }
    catch {
      return false;
    }

    return true;
  }

  return {
    copyToClipboard,
  };
};
