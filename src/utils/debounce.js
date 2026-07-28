/**
 * Returns a debounced version of `fn` that waits `wait` ms after the last call.
 */
export function debounce(fn, wait = 400) {
  let timer;
  const debounced = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
  debounced.cancel = () => clearTimeout(timer);
  return debounced;
}
