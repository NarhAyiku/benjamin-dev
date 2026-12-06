import { describe, expect, it } from "vitest";
import { resolveReadmeLinks } from "./readmeLinks";

const RAW = "https://raw.githubusercontent.com/NarhAyiku/rinamas/HEAD";
const BLOB = "https://github.com/NarhAyiku/rinamas/blob/HEAD";
const resolve = (markdown: string) =>
  resolveReadmeLinks(markdown, "NarhAyiku", "rinamas");

describe("resolveReadmeLinks", () => {
  it.each([
    ["![Hero](docs/hero.jpg)", `![Hero](${RAW}/docs/hero.jpg)`],
    ["![Hero](./hero.jpg 'Title')", `![Hero](${RAW}/hero.jpg 'Title')`],
    ["![Hero](/hero.jpg)", `![Hero](${RAW}/hero.jpg)`],
    ["[Setup](docs/SETUP.md#run)", `[Setup](${BLOB}/docs/SETUP.md#run)`],
    [
      '<img src=".github/hero.jpg" width="96">',
      `<img src="${RAW}/.github/hero.jpg" width="96">`,
    ],
    ['<a href="LICENSE">MIT</a>', `<a href="${BLOB}/LICENSE">MIT</a>`],
  ])("points %s at GitHub", (input, expected) => {
    expect(resolve(input)).toBe(expected);
  });

  it("handles an image inside a link", () => {
    expect(resolve("[![Logo](logo.svg)](docs/README.md)")).toBe(
      `[![Logo](${RAW}/logo.svg)](${BLOB}/docs/README.md)`
    );
  });

  it.each([
    "[Site](https://rinamas.com)",
    "![Badge](https://img.shields.io/x.svg)",
    "[Mail](mailto:a@example.com)",
    "[Top](#top)",
    "[CDN](//cdn.example.com/a)",
    "[Spaces](<my file.md>)",
    "`[x](y.md)`",
    "```md\n![x](y.png)\n```",
  ])("leaves %s alone", input => {
    expect(resolve(input)).toBe(input);
  });

  it.each(["![", "<img ", "<a "])(
    "stays fast when a README repeats an unclosed %s",
    opening => {
      const start = performance.now();
      resolve(opening.repeat(40_000));

      expect(performance.now() - start).toBeLessThan(1_000);
    }
  );
});
