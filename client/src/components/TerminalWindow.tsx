import { X } from 'lucide-react';

interface TerminalWindowProps {
  title: string;
  children: React.ReactNode;
  onClose?: () => void;
}

export default function TerminalWindow({ title, children, onClose }: TerminalWindowProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-terminal-bg border-2 border-terminal-border rounded-lg shadow-2xl overflow-hidden">
        {/* Terminal Header */}
        <div className="bg-terminal-header-bg border-b border-terminal-border px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-terminal-text-muted text-sm font-mono">{title}</span>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-terminal-text-muted hover:text-terminal-text transition-colors"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Terminal Content */}
        <div className="overflow-y-auto max-h-[calc(100vh-120px)]">
          {children}
        </div>
      </div>
    </div>
  );
}
