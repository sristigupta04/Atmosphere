export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

interface FetchOptions {
  timeoutMs?: number;
  retries?: number;
  signal?: AbortSignal;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Central HTTP helper: timeout, limited retries for transient failures and
 * consistent error messages. Aborted requests are never retried.
 */
export async function fetchJson<T>(url: string, options: FetchOptions = {}): Promise<T> {
  const { timeoutMs = 12000, retries = 1, signal } = options;
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const onAbort = () => controller.abort();
    signal?.addEventListener('abort', onAbort, { once: true });

    try {
      if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
      const response = await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });

      if (!response.ok) {
        const retryable = response.status >= 500 || response.status === 429;
        lastError = new ApiError(`Request failed with status ${response.status}`, response.status);
        if (retryable && attempt < retries) {
          await sleep(400 * (attempt + 1));
          continue;
        }
        throw lastError;
      }

      return (await response.json()) as T;
    } catch (error) {
      if (signal?.aborted && (error as Error).name === 'AbortError') throw error;
      lastError = error;
      const isTimeout = (error as Error).name === 'AbortError';
      const isNetwork = error instanceof TypeError;
      if ((isTimeout || isNetwork) && attempt < retries) {
        await sleep(400 * (attempt + 1));
        continue;
      }
      if (isTimeout) throw new ApiError('The weather service took too long to respond.');
      if (isNetwork) throw new ApiError('Network unavailable. Check your connection.');
      throw error;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
    }
  }

  throw lastError instanceof Error ? lastError : new ApiError('Unable to load data.');
}

export function errorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  return 'Something went wrong. Please try again.';
}
