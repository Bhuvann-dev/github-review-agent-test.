/**
 * Builds a greeting message for the given user.
 *
 * @param name - The name of the user to greet.
 * @returns A friendly greeting string.
 */
export function buildGreeting(name: string, greeting: string): string {
  return `${greeting}, ${name}!`;
}
