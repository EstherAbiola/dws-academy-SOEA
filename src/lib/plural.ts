/** "1 lesson", "2 lessons", "1 quiz", "3 quizzes": every count on the site goes through this. */
export function plural(count: number, one: string, many = `${one}s`): string {
  return `${count} ${count === 1 ? one : many}`;
}
