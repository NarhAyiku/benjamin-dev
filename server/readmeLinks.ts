const CODE = /(```[\s\S]*?```|`[^`\n]+`)/;
// Already absolute (has a scheme or starts with //) or a same-page #anchor.
const NOT_RELATIVE = /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i;
// The {0,n} limits stop an unclosed tag from scanning the rest of the file.
const MARKDOWN_IMAGE = /(!\[[^\]]{0,300}\]\()([^)\s<][^)\s]*)/g;
const MARKDOWN_LINK = /(\]\()([^)\s<][^)\s]*)/g;
const HTML_IMAGE = /(<img\b[^>]{0,500}?\ssrc=")([^"]+)/gi;
const HTML_LINK = /(<a\b[^>]{0,500}?\shref=")([^"]+)/gi;

/**
 * Point a README's relative images and links at GitHub. Without this the
 * browser resolves them against the portfolio, where those files don't exist.
 * Code blocks are left as written.
 */
export function resolveReadmeLinks(
  markdown: string,
  owner: string,
  repo: string
): string {
  const against =
    (base: string) => (match: string, lead: string, to: string) =>
      NOT_RELATIVE.test(to)
        ? match
        : lead + new URL(to.replace(/^\/+/, ""), base).href;

  const toFile = against(
    `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/`
  );
  const toPage = against(`https://github.com/${owner}/${repo}/blob/HEAD/`);

  return markdown
    .split(CODE)
    .map((part, index) =>
      // split() puts the captured code blocks at odd positions.
      index % 2 === 1
        ? part
        : part
            .replace(MARKDOWN_IMAGE, toFile)
            .replace(HTML_IMAGE, toFile)
            // Images are absolute by now, so this only changes real links.
            .replace(MARKDOWN_LINK, toPage)
            .replace(HTML_LINK, toPage)
    )
    .join("");
}
