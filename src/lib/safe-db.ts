export async function safeQuery<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    console.warn("DB query failed, using fallback:", (error as Error).message);
    return fallback;
  }
}
