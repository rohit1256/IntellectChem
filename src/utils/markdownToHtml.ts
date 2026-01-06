// src/utils/markdownToHtml.ts
import showdown from 'showdown';

const converter = new showdown.Converter({
  tables: true,
  simplifiedAutoLink: true,
  strikethrough: true,
  tasklists: true,
});

export function markdownToHtml(markdown: string): string {
  if (!markdown) return '';
  return converter.makeHtml(markdown);
}
