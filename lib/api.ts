/** Sends a change to a mock API. Resolves false when it was rejected or could not be sent. */
export async function sendJson(url: string, method: "POST" | "PUT", body: unknown): Promise<boolean> {
  try {
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return response.ok;
  } catch {
    return false;
  }
}
