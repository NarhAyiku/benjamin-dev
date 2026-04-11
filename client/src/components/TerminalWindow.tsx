import { X } from "lucide-react";

interface TerminalWindowProps {
  title: string;
  children: React.ReactNode;
  onClose?: () => void;
}

export default function TerminalWindow({
  title,
  children,
  onClose,
}: TerminalWindowProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 bg-background/60 backdrop-blur-sm">
      <div className="w-full max-w-4xl bg-card border border-border/60 rounded-xl overflow-hidden shadow-[0_0_60px_hsl(263_77%_73%/0.08)]">
        {/* Header bar */}
        <div className="bg-muted/40 border-b border-border/60 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <span className="size-3 rounded-full bg-red-400/70" />
              <span className="size-3 rounded-full bg-yellow-400/70" />
              <span className="size-3 rounded-full bg-green-400/70" />
            </div>
            <span className="text-muted-foreground text-sm">{title}</span>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="overflow-y-auto max-h-[calc(100vh-120px)] bg-background/50">
          {children}
        </div>
      </div>
    </div>
  );
}
