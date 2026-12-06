import { toast } from "sonner";

/** Copy text and say what happened, including when the browser refuses. */
export async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`Copied ${text}`);
  } catch {
    toast.error(`Couldn't copy. Select it instead: ${text}`);
  }
}
