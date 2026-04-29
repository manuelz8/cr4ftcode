"use client";

import { useEffect, useRef, useState } from "react";

export function useCounter(target: number, duration = 1400, trigger = false) {
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!trigger || started.current) return;
    started.current = true;

    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = now - startTime;
      const pct = Math.min(elapsed / duration, 1);
      setValue(Math.round(pct * target));
      if (pct < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [trigger, target, duration]);

  return value;
}
