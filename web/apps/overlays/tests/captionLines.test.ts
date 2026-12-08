import { describe, expect, it } from 'vitest';
import { captionLines } from '../src/captionLines';

const measure = (s: string) => Array.from(s).length;

describe('exported screenshot captions', () => {
  it('fits Chinese after digits and Latin text, including long identifiers, without dropping characters', () => {
    const text = '请把这5个项目分成3组并在PPT中列出每一组的完整说明。ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lines = captionLines(text, 8, measure);
    expect(lines.join('')).toBe(text);
    expect(lines.every((s) => measure(s) <= 8)).toBe(true);
  });

  it('keeps whole words, blank paragraphs and emoji sequences', () => {
    expect(captionLines('one two abc\r\n\r\n👩‍🔬好', 3, measure)).toEqual(['one', 'two', 'abc', '', '👩‍🔬', '好']);
    expect(captionLines('a\u0301b\u0301', 2, measure)).toEqual(['a\u0301', 'b\u0301']);
  });
});
