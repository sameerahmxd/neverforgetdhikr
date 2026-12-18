import { ArrowUpRight } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { citation, reference, type TextEntry } from "@/lib/catalogue";
import { RequestForm } from "./RequestForm";

export default function ReferencePanel({
  entry,
  close,
  children,
}: {
  entry: TextEntry;
  close: () => void;
  children?: ReactNode;
}) {
  const ref = reference(entry);
  const source = citation(ref);
  const [report, setReport] = useState(false);
  const [message, setMessage] = useState("");
  const copy = async () => {
    const text = [source, ...ref.links.map((l) => l.url)].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Reference copied.");
    } catch {
      setMessage(text);
    }
  };
  return (
    <Dialog
      defaultOpen
      onOpenChange={(v) => {
        if (!v) close();
      }}
    >
      <DialogContent
        className="detail max-sm:translate-y-0"
        onTouchStart={(e) => e.stopPropagation()}
      >
        <DialogTitle className="text-primary pr-9">{ref.status}</DialogTitle>
        <p lang="ar" dir="rtl" className="font-arabic text-right text-3xl leading-loose">
          {entry.arabic}
        </p>
        <p className="leading-relaxed">{entry.transliteration}</p>
        <DialogDescription className="text-base leading-relaxed">{entry.meaning}</DialogDescription>
        <div className="text-sm leading-6 border-t pt-3">
          {!ref.links.length && <p>No source attributed.</p>}
          {ref.links.map((l) => (
            <div key={l.url} className="mb-2">
              <strong className="block">
                {l.source} {l.number}
              </strong>
              {l.grade && <p>{l.grade}</p>}
              <a
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center min-h-11 underline text-primary"
              >
                View Original Source <ArrowUpRight className="ml-1" size={15} aria-hidden="true" />
              </a>
            </div>
          ))}
          {ref.occasion && <p>Occasion · {ref.occasion}</p>}
          <p>Repetitions · {ref.count ?? "No fixed count verified here"}</p>
          {ref.note && <p>{ref.note}</p>}
          {entry.target !== undefined && (
            <p className="text-muted-foreground mt-2">Personal counter goal · {entry.target}</p>
          )}
        </div>
        {children}
        <div className="flex gap-3 flex-wrap justify-between text-sm underline">
          <button onClick={copy}>Copy Reference</button>
          <button aria-expanded={report} onClick={() => setReport(!report)}>
            Report an Error
          </button>
        </div>
        {message && <p role="status">{message}</p>}
        {report && <RequestForm entry={entry.id} citation={source} />}
      </DialogContent>
    </Dialog>
  );
}
