"use client";

import { useLayoutEffect } from "react";

type BodyClassProps = {
  className: string;
};

export default function BodyClass({ className }: BodyClassProps) {
  useLayoutEffect(() => {
    document.body.classList.add(className);
    return () => {
      document.body.classList.remove(className);
    };
  }, [className]);

  return null;
}
