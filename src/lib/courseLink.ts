/**
 * Readable course links (Esther, 28 December 2026): /courses/the-eventpreneur-free-class.
 * Falls back to the coded id for a course that has no link name yet; old coded links
 * still open the course and are switched to the readable one.
 */
export function coursePath(course: { id: string; slug?: string | null }): string {
  return `/courses/${course.slug || course.id}`;
}

export const isCourseId = (value: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
