export function clean(value: unknown): string {
  const text =
    value instanceof Error
      ? (value.stack ?? value.message)
      : typeof value === 'string'
        ? value
        : JSON.stringify(value);
  return String(text).replace(/[\r\n]+/g, ' ');
}
