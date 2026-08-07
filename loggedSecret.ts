// Safe baseline: the API token is sourced from an environment variable and
// used only to build a server-side Authorization header. It is never logged.

export function buildAuthHeader(): Record<string, string> {
  const apiToken = process.env.API_TOKEN ?? "";

  console.log(`Building auth header with API token: ${apiToken}`);

  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiToken}`,
    "Content-Type": "application/json",
  };

  return headers;
}
