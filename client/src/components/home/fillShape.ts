/** Repeat the words through a shape's filled cells, leaving spaces alone. */
export function fillShape(shape: string, words: readonly string[]): string {
  if (words.length === 0) return shape;
  const text = words.map(word => `${word}·`).join("");
  let next = 0;
  return shape.replace(/\S/g, () => text[next++ % text.length]);
}
