import { useSelector } from "react-redux";

import { LoadingSpinner } from "src/components/LoadingSpinner";
import { getIsLoading } from "src/root/selectors";

interface LoaderProps {
  visible?: boolean;
}

/**
 * Global loading overlay. When `visible` is omitted it subscribes to the
 * root slice's `isLoading` flag so any saga wrapped in `loadingInterceptor`
 * automatically toggles it on and off.
 */
const Loader = ({ visible }: LoaderProps = {}) => {
  const isLoading = useSelector(getIsLoading());
  const show = visible ?? isLoading;
  if (!show) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/40 backdrop-blur-sm"
    >
      <LoadingSpinner />
    </div>
  );
};

export default Loader;
