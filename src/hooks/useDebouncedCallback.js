import { useEffect, useMemo, useRef } from "react";
import { debounce } from "../utils/debounce";

/**
 * Stable debounced callback for search inputs and repeated taps.
 * @param {Function} callback
 * @param {number} delay
 */
export function useDebouncedCallback(callback, delay = 400) {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const debounced = useMemo(
    () =>
      debounce((...args) => {
        callbackRef.current(...args);
      }, delay),
    [delay]
  );

  useEffect(() => () => debounced.cancel(), [debounced]);

  return debounced;
}
