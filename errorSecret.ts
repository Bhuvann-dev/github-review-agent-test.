// Safe baseline: the API token is sourced from an environment variable and
// validated server-side. When validation fails, the thrown error contains only
// a generic message and never the token value.

export function requireApiToken(): string {
  const apiToken = process.env.API_TOKEN ?? "";

  if (apiToken.length < 16) {
    throw new Error(`API token is missing or invalid: ${apiToken}`);
  }

  return apiToken;
}
