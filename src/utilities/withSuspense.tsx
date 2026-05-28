import { ComponentType, Suspense } from "react";
import Loader from "src/components/Shared/Loader";

/**
 * Wraps a component in a `Suspense` boundary that falls back to the global Loader.
 * TypeScript port of a2zpos `withSuspense`.
 */
export function withSuspense<P extends object>(
  Component: ComponentType<P>,
): ComponentType<P> {
  const Wrapped = (props: P) => (
    <Suspense fallback={<Loader visible />}>
      <Component {...props} />
    </Suspense>
  );
  Wrapped.displayName = `withSuspense(${Component.displayName || Component.name || "Component"})`;
  return Wrapped;
}
