/** Keep the page intent and one complete institutional suffix. */
export function institutionalTitle(title: string, name: string): string {
  if (title.includes(name)) return title;
  return title.trim() ? `${title.trim()} | ${name}` : name;
}
