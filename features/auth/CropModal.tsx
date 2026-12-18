"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ImageIcon, WarningIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

const OUTPUT_SIZE = 320;
/** Crop circle diameter as a share of the square crop area (280 / 376 in the design). */
const CIRCLE_RATIO = 0.745;
const START_ZOOM = 0.27;
const MAX_EXTRA_ZOOM = 2; // slider 0 → fit, slider 1 → 3× the fitted size

interface CropModalProps {
  file: File;
  onCancel: () => void;
  onSave: (dataUrl: string) => void;
}

type Status = "loading" | "ready" | "saving" | "failed";

/** 3f — "Crop your photo": drag to reposition, slider to zoom, Save uploads (mock) and returns a 320px JPEG. */
export function CropModal({ file, onCancel, onSave }: CropModalProps) {
  const titleId = useId();
  const areaRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [src, setSrc] = useState("");
  const [status, setStatus] = useState<Status>("loading");
  const [side, setSide] = useState(376);
  const [zoom, setZoom] = useState(START_ZOOM);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  // Read + decode the chosen file. A data URL (not a blob URL) so nothing is revoked while React re-runs effects.
  useEffect(() => {
    let cancelled = false;
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result);
      const img = new Image();
      img.onload = () => {
        if (cancelled) return;
        setSrc(url);
        setImage(img);
        setStatus("ready");
      };
      img.onerror = () => {
        if (!cancelled) setStatus("failed");
      };
      img.src = url;
    };
    reader.onerror = () => {
      if (!cancelled) setStatus("failed");
    };
    reader.readAsDataURL(file);
    return () => {
      cancelled = true;
      reader.abort?.();
    };
  }, [file]);

  // Keep the geometry in step with the rendered size of the square crop area.
  useLayoutEffect(() => {
    const node = areaRef.current;
    if (!node) return;
    const measure = () => setSide(node.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [status]);

  const fit = image ? side / Math.min(image.naturalWidth, image.naturalHeight) : 1;
  const scale = fit * (1 + zoom * MAX_EXTRA_ZOOM);

  const clamp = useCallback(
    (x: number, y: number, nextScale: number) => {
      if (!image) return { x: 0, y: 0 };
      const maxX = Math.max(0, (image.naturalWidth * nextScale - side) / 2);
      const maxY = Math.max(0, (image.naturalHeight * nextScale - side) / 2);
      return { x: Math.min(maxX, Math.max(-maxX, x)), y: Math.min(maxY, Math.max(-maxY, y)) };
    },
    [image, side],
  );

  function onZoom(value: number) {
    setZoom(value);
    setOffset((current) => clamp(current.x, current.y, fit * (1 + value * MAX_EXTRA_ZOOM)));
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y };
  }
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    setOffset(clamp(drag.current.ox + event.clientX - drag.current.x, drag.current.oy + event.clientY - drag.current.y, scale));
  }
  function onPointerUp() {
    drag.current = null;
  }
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = 12;
    const delta: Record<string, [number, number]> = {
      ArrowLeft: [step, 0],
      ArrowRight: [-step, 0],
      ArrowUp: [0, step],
      ArrowDown: [0, -step],
    };
    const move = delta[event.key];
    if (!move) return;
    event.preventDefault();
    setOffset((current) => clamp(current.x + move[0], current.y + move[1], scale));
  }

  function render(): string | null {
    if (!image) return null;
    const diameter = side * CIRCLE_RATIO;
    const size = diameter / scale;
    const sx = image.naturalWidth / 2 - offset.x / scale - size / 2;
    const sy = image.naturalHeight / 2 - offset.y / scale - size / 2;
    const canvas = document.createElement("canvas");
    canvas.width = OUTPUT_SIZE;
    canvas.height = OUTPUT_SIZE;
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
    context.drawImage(image, sx, sy, size, size, 0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
    return canvas.toDataURL("image/jpeg", 0.9);
  }

  async function save() {
    const dataUrl = render();
    if (!dataUrl) return setStatus("failed");
    setStatus("saving");
    try {
      const response = await fetch("/api/avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileName: file.name, size: file.size, type: file.type }),
      });
      if (!response.ok) throw new Error("upload failed");
      onSave(dataUrl);
    } catch {
      setStatus("failed");
    }
  }

  const failed = status === "failed";

  return (
    <Modal
      onClose={onCancel}
      labelledBy={titleId}
      closeOnBackdrop={false}
      // Same top-anchoring as the auth card: the upload-failed text grows downwards (top at y 160 in the 960px frames).
      panelClassName="max-w-[440px] rounded-2xl bg-surface-raised px-8 pb-[33px] pt-[33px] shadow-elevation-lg [@media(min-width:1024px)_and_(min-height:900px)]:mt-[calc(50dvh-336px)]"
    >
      <h2 id={titleId} className="text-center text-title-md text-text-primary">
        {failed ? "Upload failed" : "Crop your photo"}
      </h2>
      <p className="mx-auto mt-[19px] max-w-[345px] text-center text-modal-sub text-text-secondary">
        {failed ? "Check your connection and try again." : "For best results, use a PNG or JPG image at least 300 × 300px."}
      </p>

      {failed ? (
        <div className="mt-5 flex aspect-square flex-col items-center justify-center rounded-xl bg-surface-muted pb-1" role="alert">
          <span className="flex size-14 items-center justify-center rounded-full bg-surface-raised text-text-primary">
            <WarningIcon size={30} strokeWidth={0.85} />
          </span>
          <span className="mt-3 text-body-sm-medium text-text-primary">Upload failed</span>
        </div>
      ) : (
        <>
          <div
            ref={areaRef}
            tabIndex={0}
            role="group"
            aria-label="Crop area. Drag, or use the arrow keys, to position your photo."
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onKeyDown={onKeyDown}
            className="relative mt-5 aspect-square w-full cursor-grab touch-none select-none overflow-hidden rounded-xl bg-surface-muted active:cursor-grabbing"
          >
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element -- the user's own file as a data URL; nothing to optimise
              <img
                src={src}
                alt=""
                draggable={false}
                className="pointer-events-none absolute left-1/2 top-1/2 max-w-none"
                style={{
                  width: image.naturalWidth * scale,
                  height: image.naturalHeight * scale,
                  transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
                }}
              />
            ) : null}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-white"
              style={{ width: `${CIRCLE_RATIO * 100}%`, height: `${CIRCLE_RATIO * 100}%` }}
            />
          </div>
          <div className="mt-[18px] flex h-6 items-center gap-4 pl-px pr-0.5 text-text-muted">
            <ImageIcon size={14} />
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={zoom}
              onChange={(event) => onZoom(Number(event.target.value))}
              aria-label="Zoom"
              disabled={!image}
              className="zoom-slider min-w-0 flex-1"
            />
            <ImageIcon size={16} />
          </div>
        </>
      )}

      <div className={`grid grid-cols-[3fr_4fr] gap-4 ${failed ? "mt-5" : "mt-[18px]"}`}>
        <button
          type="button"
          onClick={onCancel}
          className="h-12 rounded-md text-body-sm text-text-secondary transition-colors hover:text-text-primary"
        >
          Cancel
        </button>
        {failed ? (
          <Button size="roomy" onClick={() => void save()} disabled={!image}>
            Try Again
          </Button>
        ) : (
          <Button size="roomy" onClick={() => void save()} disabled={status !== "ready"}>
            {status === "saving" ? "Saving…" : "Save Photo"}
          </Button>
        )}
      </div>
    </Modal>
  );
}
