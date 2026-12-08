export async function fetchApi<T>(path: string): Promise<T> {
  const url = `/api/py${path.startsWith("/") ? path : `/${path}`}`;

  const response = await fetch(url);

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || `API error: ${response.status}`);
  }

  return response.json();
}
