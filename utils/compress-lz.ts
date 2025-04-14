import lzString from 'lz-string';

const { compressToEncodedURIComponent, decompressFromEncodedURIComponent } = lzString;

export function compressJson(json: object): string {
  const str = JSON.stringify(json);
  return compressToEncodedURIComponent(str);
}

export function decompressJson(encoded: string): object {
  const str = decompressFromEncodedURIComponent(encoded);
  return JSON.parse(str ?? '{}');
}
