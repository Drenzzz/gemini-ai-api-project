"use client";

import { useEffect, useState, useRef } from "react";

export function useTypewriter(content: string, isStreaming: boolean, speed = 18) {
  const [displayed, setDisplayed] = useState(content);
  const contentRef = useRef(content);
  const indexRef = useRef(content.length);

  useEffect(() => {
    contentRef.current = content;
  }, [content]);

  useEffect(() => {
    if (!isStreaming) {
      const id = setTimeout(() => {
        const target = contentRef.current;
        setDisplayed(target);
        indexRef.current = target.length;
      }, 0);
      return () => clearTimeout(id);
    }

    const id = setInterval(() => {
      const target = contentRef.current;
      if (indexRef.current < target.length) {
        indexRef.current += 1;
        setDisplayed(target.slice(0, indexRef.current));
      }
    }, speed);

    return () => clearInterval(id);
  }, [isStreaming, speed]);

  return displayed;
}
