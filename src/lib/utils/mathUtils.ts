export function getClamper(min: number, max: number) {
  return (value: number) => Math.max(min, Math.min(max, value));
}
