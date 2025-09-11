export type MaskPath = string | string[];
export type MaskPlaceholder = string;

export default function maskObject<T extends Record<string, unknown>>(
  obj: T,
  maskPaths: MaskPath[] = [],
  placeholder: MaskPlaceholder = '[MASKED]',
): T {
  const result: T = structuredClone(obj);

  for (const path of maskPaths) {
    const keys: string[] = Array.isArray(path) ? path : path.split('.');
    let current: unknown = result;

    // Drill down to parent of the target key
    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];

      if (
        typeof current === 'object'
        && current !== null
        && typeof key === 'string'
        && key in current
      ) {
        current = (current as Record<string, unknown>)[key];
      }
      else {
        current = undefined;
        break;
      }
    }

    // Mask the final key if possible
    if (
      typeof current === 'object'
      && current !== null
    ) {
      const finalKey = keys[keys.length - 1];
      const objRef = current as Record<string, unknown>;

      if (finalKey != null && finalKey in objRef) {
        objRef[finalKey] = placeholder;
      }
    }
  }

  return result;
}
