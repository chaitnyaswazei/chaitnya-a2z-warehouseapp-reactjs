import { ComponentType } from "react";

/**
 * No-op routing HOC. The warehouse app uses an internal `PageType` switch in
 * `routes/index.tsx` instead of `react-router-dom`. This shim preserves the
 * a2zpos enhancement signature without introducing a router dependency.
 */
export function withRouter<P extends object>(
  Component: ComponentType<P>,
): ComponentType<P> {
  const Wrapped = (props: P) => <Component {...props} />;
  Wrapped.displayName = `withRouter(${Component.displayName || Component.name || "Component"})`;
  return Wrapped;
}
