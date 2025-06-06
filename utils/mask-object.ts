export type MaskPath = string | string[];
export type MaskPlaceholder = string;

export function maskObject<T extends Record<string, unknown>>(
  obj: T,
  maskPaths: MaskPath[] = [],
  placeholder: MaskPlaceholder = '[MASKED]',
): T {
  const result: T = structuredClone(obj);

  for (const path of maskPaths) {
    const keys = Array.isArray(path) ? path : path.split('.');
    let current: unknown = result;

    // Drill down to parent of the target key
    for (let i = 0; i < keys.length - 1; i++) {
      if (
        typeof current === 'object'
        && current !== null
        && keys[i] in current
      ) {
        current = (current as Record<string, unknown>)[keys[i]];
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

      if (finalKey in objRef) {
        objRef[finalKey] = placeholder;
      }
    }
  }

  return result;
}
