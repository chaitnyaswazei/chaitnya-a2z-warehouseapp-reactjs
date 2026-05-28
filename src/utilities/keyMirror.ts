/**
 * Typed key mirror utility.
 *
 * Mirrors the a2zpos `keyMirrorRecursive` from `fbjs`: returns a frozen object
 * whose values equal `${prefix}/${key}`. Used to produce unique action type
 * strings scoped to a feature `pageName`.
 *
 * @example
 *   const ActionTypes = keyMirror(["API_GET_LIST", "RESET_DATA"] as const, "DashboardPage");
 *   ActionTypes.API_GET_LIST // "DashboardPage/API_GET_LIST"
 */
export type KeyMirror<K extends readonly string[]> = {
  readonly [P in K[number]]: string;
};

export function keyMirror<K extends readonly string[]>(
  keys: K,
  prefix: string,
): KeyMirror<K> {
  const result = {} as Record<string, string>;
  for (const key of keys) {
    result[key] = `${prefix}/${key}`;
  }
  return Object.freeze(result) as KeyMirror<K>;
}
