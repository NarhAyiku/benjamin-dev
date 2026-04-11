"use client";

import { ExternalLink, Github, Globe, Loader2 } from "lucide-react";
import { Streamdown } from "streamdown";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { trpc } from "@/lib/trpc";

interface ProjectReadmeDialogProps {
  projectName: string | null;
  projectUrl?: string | null;
  liveUrl?: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SOURCE_LABEL: Record<string, string> = {
  github: "source: github",
  cached: "source: cached",
  local: "source: local",
};

export default function ProjectReadmeDialog({
  projectName,
  projectUrl,
  liveUrl,
  open,
  onOpenChange,
}: ProjectReadmeDialogProps) {
  const enabled = !!projectName && open;

  const { data, isLoading, isError } = trpc.github.readme.useQuery(
    { name: projectName ?? "" },
    {
      enabled,
      staleTime: 5 * 60 * 1000, // 5 minutes — README doesn't churn on every click
      retry: 1,
    }
  );

  const sourceBadge = data?.source ? SOURCE_LABEL[data.source] : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border border-border/60 text-foreground sm:max-w-3xl max-h-[85vh] overflow-hidden flex flex-col p-0">
        <DialogHeader className="p-6 pb-4 border-b border-border/60">
          <div className="flex items-start justify-between gap-4 pr-8">
            <div className="flex-1 min-w-0">
              <DialogTitle className="text-xl font-semibold tracking-tight break-words">
                <span className="gradient-text">
                  {projectName ?? "README.md"}
                </span>
              </DialogTitle>
              {sourceBadge && (
                <p className="text-muted-foreground text-xs mt-1 uppercase tracking-wider">
                  {sourceBadge}
                </p>
              )}
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-primary hover:text-primary/80 text-xs"
                  onClick={e => e.stopPropagation()}
                >
                  <Globe size={14} />
                  <span>live site</span>
                  <ExternalLink size={12} />
                </a>
              )}
              {projectUrl && (
                <a
                  href={projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-muted-foreground hover:text-primary text-xs"
                  onClick={e => e.stopPropagation()}
                >
                  <Github size={14} />
                  <span>github</span>
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto p-6 pt-4">
          {isLoading && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 size={16} className="animate-spin" />
              <span>Loading README…</span>
            </div>
          )}

          {!isLoading && isError && (
            <div className="space-y-2 text-muted-foreground">
              <p className="text-destructive">Could not load README.</p>
              <p className="text-sm">
                {projectUrl ? (
                  <>
                    Try viewing the repo on{" "}
                    <a
                      href={projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 underline"
                    >
                      GitHub
                    </a>
                    .
                  </>
                ) : (
                  "Check back later."
                )}
              </p>
            </div>
          )}

          {!isLoading && !isError && data && !data.content && (
            <div className="space-y-2 text-muted-foreground">
              <p>No README available.</p>
              <p className="text-sm">
                This project doesn&apos;t have a README yet.
                {projectUrl && (
                  <>
                    {" "}
                    Visit it on{" "}
                    <a
                      href={projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 underline"
                    >
                      GitHub
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
          )}

          {!isLoading && !isError && data?.content && (
            <div
              className={[
                "prose prose-invert max-w-none",
                "prose-headings:text-foreground prose-headings:font-semibold prose-headings:tracking-tight",
                "prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg",
                "prose-p:text-muted-foreground prose-p:leading-relaxed",
                "prose-a:text-primary hover:prose-a:text-primary/80 prose-a:no-underline hover:prose-a:underline",
                "prose-strong:text-foreground",
                "prose-code:text-primary prose-code:bg-muted/60 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none",
                "prose-pre:bg-muted/40 prose-pre:border prose-pre:border-border/60 prose-pre:text-foreground",
                "prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground prose-blockquote:not-italic",
                "prose-hr:border-border/60",
                "prose-li:text-muted-foreground prose-li:marker:text-primary",
                "prose-table:border prose-table:border-border/60",
                "prose-th:border prose-th:border-border/60 prose-th:text-foreground prose-th:px-2 prose-th:py-1",
                "prose-td:border prose-td:border-border/60 prose-td:px-2 prose-td:py-1",
              ].join(" ")}
            >
              <Streamdown parseIncompleteMarkdown={false}>
                {data.content}
              </Streamdown>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
