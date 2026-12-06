"use client";

import { useEffect } from "react";

export default function ImageProtection() {
  useEffect(() => {
    const isImage = (target: EventTarget | null) =>
      target instanceof Element &&
      Boolean(target.closest("img"));

    const protectImage = (event: Event) => {
      if (isImage(event.target)) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", protectImage);
    document.addEventListener("dragstart", protectImage);

    return () => {
      document.removeEventListener("contextmenu", protectImage);
      document.removeEventListener("dragstart", protectImage);
    };
  }, []);

  return (
    <style>{`
      img {
        -webkit-user-drag: none;
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
      }
    `}</style>
  );
}
