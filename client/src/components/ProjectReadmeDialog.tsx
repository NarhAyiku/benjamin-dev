'use client';

import { ExternalLink, Github, Globe, Loader2 } from 'lucide-react';
import { Streamdown } from 'streamdown';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { trpc } from '@/lib/trpc';

interface ProjectReadmeDialogProps {
  projectName: string | null;
  projectUrl?: string | null;
  liveUrl?: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SOURCE_LABEL: Record<string, string> = {
  github: '[source: github]',
  cached: '[source: cached]',
  local: '[source: local]',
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
    { name: projectName ?? '' },
    {
      enabled,
      staleTime: 5 * 60 * 1000, // 5 minutes — README doesn't churn on every click
      retry: 1,
    },
  );

  const sourceBadge = data?.source ? SOURCE_LABEL[data.source] : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="bg-terminal-bg border border-terminal-border text-terminal-text sm:max-w-3xl max-h-[85vh] overflow-hidden flex flex-col font-mono p-0"
      >
        <DialogHeader className="p-6 pb-4 border-b border-terminal-border">
          <div className="flex items-start justify-between gap-4 pr-8">
            <div className="flex-1 min-w-0">
              <DialogTitle className="text-terminal-accent-bright font-mono text-xl break-words">
                $ cat {projectName ?? 'README.md'}
              </DialogTitle>
              {sourceBadge && (
                <p className="text-terminal-text-dim text-xs mt-1">{sourceBadge}</p>
              )}
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-terminal-accent-bright hover:text-terminal-accent text-xs"
                  onClick={(e) => e.stopPropagation()}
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
                  className="flex items-center gap-1 text-terminal-accent hover:text-terminal-accent-bright text-xs"
                  onClick={(e) => e.stopPropagation()}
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
            <div className="flex items-center gap-2 text-terminal-text-muted">
              <Loader2 size={16} className="animate-spin" />
              <span>loading readme...</span>
            </div>
          )}

          {!isLoading && isError && (
            <div className="space-y-2 text-terminal-text-muted">
              <p className="text-destructive">$ error: could not load readme</p>
              <p className="text-sm">
                {projectUrl ? (
                  <>
                    Try viewing the repo on{' '}
                    <a
                      href={projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-terminal-accent hover:text-terminal-accent-bright underline"
                    >
                      GitHub
                    </a>
                    .
                  </>
                ) : (
                  'Check back later.'
                )}
              </p>
            </div>
          )}

          {!isLoading && !isError && data && !data.content && (
            <div className="space-y-2 text-terminal-text-muted">
              <p>$ no readme available</p>
              <p className="text-sm">
                This project doesn&apos;t have a README yet.
                {projectUrl && (
                  <>
                    {' '}
                    Visit it on{' '}
                    <a
                      href={projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-terminal-accent hover:text-terminal-accent-bright underline"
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
                'prose prose-invert max-w-none font-mono',
                'prose-headings:text-terminal-accent-bright prose-headings:font-bold',
                'prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg',
                'prose-p:text-terminal-text',
                'prose-a:text-terminal-accent hover:prose-a:text-terminal-accent-bright prose-a:no-underline hover:prose-a:underline',
                'prose-strong:text-terminal-text',
                'prose-code:text-terminal-accent prose-code:bg-terminal-header-bg prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none',
                'prose-pre:bg-terminal-header-bg prose-pre:border prose-pre:border-terminal-border prose-pre:text-terminal-text',
                'prose-blockquote:border-l-terminal-accent prose-blockquote:text-terminal-text-muted prose-blockquote:not-italic',
                'prose-hr:border-terminal-border',
                'prose-li:text-terminal-text prose-li:marker:text-terminal-accent',
                'prose-table:border prose-table:border-terminal-border',
                'prose-th:border prose-th:border-terminal-border prose-th:text-terminal-accent-bright prose-th:px-2 prose-th:py-1',
                'prose-td:border prose-td:border-terminal-border prose-td:px-2 prose-td:py-1',
              ].join(' ')}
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
