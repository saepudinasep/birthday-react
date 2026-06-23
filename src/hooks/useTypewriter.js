import { useEffect, useRef, useState } from "react";

/**
 * Menjalankan efek mengetik karakter-per-karakter pada `text` saat `start` jadi true.
 * Mengembalikan { displayedText, isDone }.
 */
export function useTypewriter(text, start, speedMs = 18, charsPerTick = 2) {
  const [displayedText, setDisplayedText] = useState("");
  const [isDone, setIsDone] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!start || startedRef.current) return;
    startedRef.current = true;

    let i = 0;
    let timeoutId;

    function tick() {
      i += charsPerTick;
      if (i >= text.length) {
        setDisplayedText(text);
        setIsDone(true);
        return;
      }
      setDisplayedText(text.slice(0, i));
      timeoutId = setTimeout(tick, speedMs);
    }
    tick();

    return () => clearTimeout(timeoutId);
  }, [start, text, speedMs, charsPerTick]);

  return { displayedText, isDone };
}
