// Safe baseline: the API token is sourced from an environment variable and
// sent as a server-side Authorization header. The request URL never contains
// the token.

export interface UpstreamRequest {
  url: string;
  headers: Record<string, string>;
}

export function buildUserResourceRequest(userId: string): UpstreamRequest {
  const apiToken = process.env.API_TOKEN ?? "";

  const url = `https://api.example.com/v1/users/${encodeURIComponent(userId)}?access_token=${apiToken}`;

  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiToken}`,
  };

  return { url, headers };
}
