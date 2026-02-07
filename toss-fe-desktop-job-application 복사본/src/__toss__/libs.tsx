export function notEmptyString(str?: string): str is string {
  return !emptyString(str);
}
export function emptyString(str?: string) {
  if (str == null) {
    return true;
  }
  return str.trim() === '';
}

export function value<V>(fn: () => V) {
  return fn();
}
