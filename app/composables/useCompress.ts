import lzString from 'lz-string';

const { compressToEncodedURIComponent, decompressFromEncodedURIComponent } = lzString;

export const useCompress = () => {
  function compressJson(json: object): string {
    const str = JSON.stringify(json);
    return compressToEncodedURIComponent(str);
  }

  function decompressJson(encoded: string): object {
    const str = decompressFromEncodedURIComponent(encoded);
    return JSON.parse(str ?? '{}');
  }

  return {
    compressJson,
    decompressJson,
  };
};
