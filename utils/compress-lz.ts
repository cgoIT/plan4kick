import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string';

export function compressJson(json: object): string {
  const str = JSON.stringify(json);
  return compressToEncodedURIComponent(str);
}

export function decompressJson(encoded: string): object {
  const str = decompressFromEncodedURIComponent(encoded);
  return JSON.parse(str ?? '{}');
}
