"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { SitePreview } from "./SitePreview";

const WIDTH = 800;
const HEIGHT = 763;

/** Renders the 800px preview at full size when there is room, and scales it down to fit narrower screens. */
export function ScaledPreview({ username, accent, fontFamily }: { username: string; accent: string; fontFamily: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const node = hostRef.current;
    if (!node) return;
    const measure = () => setScale(Math.min(1, node.clientWidth / WIDTH));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const vars = { "--accent": accent, "--preview-font": fontFamily } as CSSProperties;

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={`Preview of your website at creators.app/${username}`}
      className="min-w-0"
      style={{ height: HEIGHT * scale, overflow: scale < 1 ? "hidden" : "visible" }}
    >
      <div
        // inert: the mini-site is a picture of the page, not something to tab into
        inert
        style={{ ...vars, width: WIDTH, height: HEIGHT, transform: `scale(${scale})`, transformOrigin: "top left" }}
      >
        <SitePreview username={username} />
      </div>
    </div>
  );
}
