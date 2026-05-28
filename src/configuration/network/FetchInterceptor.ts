/**
 * Lifecycle hooks for the unified fetch layer.
 *
 * Modeled after a2zpos `FetchInterceptor` but typed and Promise-based.
 * Hooks can be registered to observe request start, success, failure,
 * and connection errors — used by the global loader and root error dialog.
 */

export interface InterceptorRequest {
  url: string;
  method: string;
}

export interface InterceptorHooks {
  onBeforeRequest?: (request: InterceptorRequest) => void;
  onRequestSuccess?: (
    response: Response,
    request: InterceptorRequest,
  ) => void;
  onRequestFailure?: (
    response: Response,
    request: InterceptorRequest,
  ) => void;
  onConnectionError?: (
    error: unknown,
    request: InterceptorRequest,
  ) => void;
}

type Registration = { id: number; hooks: InterceptorHooks };

let nextId = 1;
const registrations: Registration[] = [];

export const FetchInterceptor = {
  register(hooks: InterceptorHooks): () => void {
    const id = nextId++;
    registrations.push({ id, hooks });
    return () => {
      const index = registrations.findIndex((r) => r.id === id);
      if (index >= 0) registrations.splice(index, 1);
    };
  },

  notifyBeforeRequest(request: InterceptorRequest): void {
    for (const { hooks } of registrations) hooks.onBeforeRequest?.(request);
  },

  notifyRequestSuccess(
    response: Response,
    request: InterceptorRequest,
  ): void {
    for (const { hooks } of registrations)
      hooks.onRequestSuccess?.(response, request);
  },

  notifyRequestFailure(
    response: Response,
    request: InterceptorRequest,
  ): void {
    for (const { hooks } of registrations)
      hooks.onRequestFailure?.(response, request);
  },

  notifyConnectionError(error: unknown, request: InterceptorRequest): void {
    for (const { hooks } of registrations)
      hooks.onConnectionError?.(error, request);
  },
};
