export function formatDate(date: Date): string {
  // UTC so a build on an Eastern-time laptop doesn't show the day before
  return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(date);
}
