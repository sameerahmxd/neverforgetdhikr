import { BookOpen } from "lucide-react";
import { lazy, Suspense, useState, useRef, type ReactNode } from "react";
import type { TextEntry } from "@/lib/catalogue";

const Panel = lazy(() => import("./ReferencePanel"));
export function Reference({
  entry,
  children,
  label = false,
}: {
  entry: TextEntry;
  children?: ReactNode;
  label?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        type="button"
        ref={trigger}
        aria-haspopup="dialog"
        aria-label="View reference"
        className="reference-button"
        onClick={() => setOpen(true)}
      >
        <BookOpen size={17} />
        {label && "Details"}
      </button>
      {open && (
        <Suspense
          fallback={
            <span role="status" className="sr-only">
              Opening reference
            </span>
          }
        >
          <Panel
            entry={entry}
            close={() => {
              setOpen(false);
              requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
            }}
          >
            {children}
          </Panel>
        </Suspense>
      )}
    </>
  );
}
