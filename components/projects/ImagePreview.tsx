"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/types/content";

type ImageSize = { width: number; height: number };

export function ImagePreview({ item, onClose }: { item: GalleryItem; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const centre = useRef<{ x: number; y: number; viewportX: number; viewportY: number } | null>(null);
  const targetZoom = useRef(1);
  const previousFit = useRef(1);
  const [size, setSize] = useState<ImageSize | null>(null);
  const [zoom, setZoom] = useState(1);
  const [fit, setFit] = useState(1);
  const [failed, setFailed] = useState(false);
  const captionId = useId();
  const hintId = useId();

  useEffect(() => {
    const element = dialog.current;
    const opener = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element?.showModal();
    closeButton.current?.focus({ preventScroll: true });

    return () => {
      element?.close();
      document.body.style.overflow = overflow;
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const element = viewport.current;
    if (!element || !size) return;
    const observer = new ResizeObserver(() => {
      if (element.clientWidth <= 48 || element.clientHeight <= 48) return;
      const nextFit = Math.min((element.clientWidth - 48) / size.width, (element.clientHeight - 48) / size.height, 1);
      const oldFit = previousFit.current;
      previousFit.current = nextFit;
      setFit(nextFit);
      setZoom(current => Math.abs(current - oldFit) < 0.001 ? nextFit : current);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [size]);

  useLayoutEffect(() => {
    targetZoom.current = zoom;
    const element = viewport.current;
    const picture = image.current;
    const point = centre.current;
    if (!element || !picture || !point) return;
    const viewRect = element.getBoundingClientRect();
    const imageRect = picture.getBoundingClientRect();
    element.scrollLeft += imageRect.left + point.x * zoom - viewRect.left - point.viewportX;
    element.scrollTop += imageRect.top + point.y * zoom - viewRect.top - point.viewportY;
    centre.current = null;
  }, [zoom]);

  const changeZoom = useCallback((value: number, anchor?: { clientX: number; clientY: number }) => {
    const element = viewport.current;
    const picture = image.current;
    if (!element || !picture || !size) return;
    const next = Math.max(fit / 2, Math.min(8, value));
    if (next === targetZoom.current) return;
    const viewRect = element.getBoundingClientRect();
    const imageRect = picture.getBoundingClientRect();
    const viewportX = anchor ? anchor.clientX - viewRect.left : element.clientWidth / 2;
    const viewportY = anchor ? anchor.clientY - viewRect.top : element.clientHeight / 2;
    centre.current = {
      x: (viewRect.left + viewportX - imageRect.left) / zoom,
      y: (viewRect.top + viewportY - imageRect.top) / zoom,
      viewportX,
      viewportY,
    };
    targetZoom.current = next;
    setZoom(next);
  }, [fit, size, zoom]);

  useEffect(() => {
    const element = viewport.current;
    if (!element || !size) return;
    function onWheel(event: WheelEvent) {
      if (!event.deltaY) return;
      event.preventDefault();
      event.stopPropagation();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element!.clientHeight : 1;
      const delta = Math.max(-100, Math.min(100, event.deltaY * unit));
      changeZoom(targetZoom.current * Math.exp(-delta * 0.002), event);
    }
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [changeZoom, size]);

  const enlarged = zoom > fit + 0.001;

  return (
    <dialog
      ref={dialog}
      className="image-preview"
      aria-label="Image preview"
      aria-describedby={`${captionId} ${hintId}`}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={event => {
        if (event.key === "Tab") {
          const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], [tabindex="0"]'));
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
          return;
        }
        if (!["+", "=", "-", "_", "0"].includes(event.key)) return;
        event.preventDefault();
        event.stopPropagation();
        changeZoom(event.key === "0" ? fit : ["+", "="].includes(event.key) ? zoom * 1.25 : zoom / 1.25);
      }}
    >
      <div className="image-preview-header">
        <h2>Image preview</h2>
        <div className="image-preview-controls" role="group" aria-label="Image zoom controls">
          <button type="button" onClick={() => changeZoom(zoom / 1.25)} disabled={!size || zoom <= fit / 2 + 0.001} aria-label="Zoom out" title="Zoom out (-)">
            <PreviewIcon kind="minus" />
          </button>
          <output aria-label="Zoom level" aria-live="polite">{size ? `${Math.round(zoom * 100)}%` : "—"}</output>
          <button type="button" onClick={() => changeZoom(zoom * 1.25)} disabled={!size || zoom >= 8} aria-label="Zoom in" title="Zoom in (+)">
            <PreviewIcon kind="plus" />
          </button>
          <button type="button" onClick={() => changeZoom(fit)} disabled={!size} title="Fit image (0)">Fit</button>
          <button type="button" ref={closeButton} onClick={onClose} aria-label="Close image preview" title="Close (Escape)">
            <PreviewIcon kind="close" />
          </button>
        </div>
      </div>
      <div
        className="image-preview-viewport"
        ref={viewport}
        tabIndex={0}
        role="region"
        aria-label="Image. Scroll to zoom and drag to explore when zoomed in."
        aria-busy={!size && !failed}
        data-enlarged={enlarged}
        onDoubleClick={() => changeZoom(enlarged ? fit : fit * 2)}
        onPointerDown={event => {
          if (!enlarged || event.pointerType !== "mouse" || event.button !== 0) return;
          event.preventDefault();
          const element = event.currentTarget;
          drag.current = { x: event.clientX, y: event.clientY, left: element.scrollLeft, top: element.scrollTop };
          element.setPointerCapture(event.pointerId);
        }}
        onPointerMove={event => {
          const start = drag.current;
          if (!start) return;
          event.currentTarget.scrollLeft = start.left + start.x - event.clientX;
          event.currentTarget.scrollTop = start.top + start.y - event.clientY;
        }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
        onLostPointerCapture={() => { drag.current = null; }}
      >
        <div className="image-preview-canvas" style={size ? { width: size.width * zoom + 48, height: size.height * zoom + 48 } : undefined}>
          {failed ? (
            <p role="alert">The preview could not load. <a href={item.src} target="_blank" rel="noreferrer">Open the original image</a>.</p>
          ) : (
            <Image
              ref={image}
              src={item.src}
              alt={item.alt}
              width={size?.width ?? 1900}
              height={size?.height ?? 907}
              unoptimized
              loading="eager"
              draggable={false}
              style={size ? { width: size.width * zoom, height: size.height * zoom } : { visibility: "hidden" }}
              onLoad={event => {
                const element = viewport.current;
                const picture = event.currentTarget;
                if (!element) return;
                const dimensions = { width: picture.naturalWidth, height: picture.naturalHeight };
                setSize(dimensions);
                if (element.clientWidth <= 48 || element.clientHeight <= 48) return;
                const initialFit = Math.min((element.clientWidth - 48) / dimensions.width, (element.clientHeight - 48) / dimensions.height, 1);
                previousFit.current = initialFit;
                setFit(initialFit);
                setZoom(initialFit);
              }}
              onError={() => setFailed(true)}
            />
          )}
          {!size && !failed ? <p className="image-preview-loading" role="status">Loading image…</p> : null}
        </div>
      </div>
      <div className="image-preview-footer">
        <p id={captionId}>{item.caption || item.alt}</p>
        <p id={hintId}>Scroll or use + and - to zoom. Drag to explore, or press 0 to fit. Escape closes the preview.</p>
      </div>
    </dialog>
  );
}

function PreviewIcon({ kind }: { kind: "plus" | "minus" | "close" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d={kind === "close" ? "M6 6l12 12M6 18 18 6" : kind === "plus" ? "M5 12h14M12 5v14" : "M5 12h14"} />
    </svg>
  );
}
