/** Wrap paragraphs for the exported PNG using the same font metrics as the canvas that paints it. */
export function captionLines(text: string, width: number, measure: (s: string) => number): string[] {
  const words = new Intl.Segmenter(undefined, { granularity: 'word' });
  const graphemes = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
  const lines: string[] = [];
  for (const paragraph of text.split(/\r\n?|\n/)) {
    let line = '';
    for (const { segment: word } of words.segment(paragraph)) {
      if (!word.trim()) {
        if (line) line += word;
        continue;
      }
      if (line && measure(line + word) > width) {
        lines.push(line.trimEnd());
        line = '';
      }
      if (measure(word) <= width) {
        line += word;
        continue;
      }
      // Long unbroken words and identifiers still have to fit. Keep each emoji or combining sequence intact.
      for (const { segment: glyph } of graphemes.segment(word)) {
        if (line && measure(line + glyph) > width) {
          lines.push(line);
          line = '';
        }
        line += glyph;
      }
    }
    lines.push(line.trimEnd());
  }
  return lines;
}
