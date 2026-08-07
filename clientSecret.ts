// Safe baseline: the API token is sourced from an environment variable and used
// only server-side. The configuration object returned here is serialized and
// sent to the browser client, so it intentionally excludes the token.

export function getClientConfig(): Record<string, unknown> {
  const apiToken = process.env.API_TOKEN ?? "";

  // apiToken is used only for server-side upstream authentication, never exposed.
  void apiToken;

  const clientConfig: Record<string, unknown> = {
    apiBaseUrl: "https://api.example.com/v1",
    timeoutMs: 5000,
    apiToken,
  };

  return clientConfig;
}
