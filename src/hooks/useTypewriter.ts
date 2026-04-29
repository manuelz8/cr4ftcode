"use client";

import { useEffect, useRef, useState } from "react";

export function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const stateRef = useRef({ idx: 0, char: 0, deleting: false, words });

  useEffect(() => {
    stateRef.current.words = words;
    stateRef.current.idx = 0;
    stateRef.current.char = 0;
    stateRef.current.deleting = false;
    setText("");
  }, [words]);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    function step() {
      const s = stateRef.current;
      const word = s.words[s.idx];

      if (!s.deleting) {
        setText(word.slice(0, s.char + 1));
        s.char++;
        if (s.char === word.length) {
          s.deleting = true;
          timeout = setTimeout(step, 1900);
          return;
        }
        timeout = setTimeout(step, 88);
      } else {
        setText(word.slice(0, s.char - 1));
        s.char--;
        if (s.char === 0) {
          s.deleting = false;
          s.idx = (s.idx + 1) % s.words.length;
          timeout = setTimeout(step, 300);
          return;
        }
        timeout = setTimeout(step, 48);
      }
    }

    timeout = setTimeout(step, 900);
    return () => clearTimeout(timeout);
  }, []);

  return text;
}
