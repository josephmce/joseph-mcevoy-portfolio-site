"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

const cvUrl = "/documents/joseph-mcevoy-cv.pdf";
const CvViewerContext = createContext<(() => void) | null>(null);

export function CvViewerProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openCv = useCallback(() => setOpen(true), []);

  return (
    <CvViewerContext.Provider value={openCv}>
      {children}
      {open ? createPortal(<CvModal onClose={() => setOpen(false)} />, document.body) : null}
    </CvViewerContext.Provider>
  );
}

export function useCvViewer() {
  const openCv = useContext(CvViewerContext);
  if (!openCv) throw new Error("CV buttons must be inside CvViewerProvider.");
  return openCv;
}

function CvModal({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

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

  return (
    <dialog
      className="cv-modal"
      ref={dialog}
      aria-labelledby="cv-modal-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={event => {
        if (event.key !== "Tab") return;
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("button, iframe, a[href]"));
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
    >
      <div className="cv-modal-header">
        <h2 id="cv-modal-title">Joseph McEvoy · CV</h2>
        <button ref={closeButton} type="button" onClick={onClose} aria-label="Close CV preview" title="Close (Escape)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false">
            <path d="m6 6 12 12M6 18 18 6" />
          </svg>
        </button>
      </div>
      <iframe className="cv-modal-document" src={`${cvUrl}#view=FitH`} title="Joseph McEvoy CV" />
      <div className="cv-modal-footer">
        <a href={cvUrl} target="_blank" rel="noreferrer">Open PDF in a new tab <ArrowIcon /></a>
      </div>
    </dialog>
  );
}
