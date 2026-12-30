import { useEffect, useState } from 'react';

const read = (key, initial) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? initial;
  } catch {
    return initial;
  }
};

// State that survives closing the page. The storage event keeps other open
// windows in step, so an old one can't overwrite newer ticks.
export function useStored(name, initial) {
  const key = `silksong-todo:${name}`;
  const [value, setValue] = useState(() => read(key, initial));

  useEffect(() => {
    const sync = (event) => {
      if (event.key === key) setValue(read(key, initial));
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key]);

  const save = (next) => {
    setValue(next);
    localStorage.setItem(key, JSON.stringify(next));
  };

  return [value, save];
}
