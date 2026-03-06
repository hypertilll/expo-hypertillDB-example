import type { BookStatus } from './types';

export const Tables = {
  books: 'books',
  chapters: 'chapters',
  bookNotes: 'book_notes',
  chapterNotes: 'chapter_notes',
} as const;

export type DemoTable = (typeof Tables)[keyof typeof Tables];

export const BOOK_STATUS_OPTIONS: Array<{ label: string; value: BookStatus }> = [
  { label: 'Queued', value: 'queued' },
  { label: 'Reading', value: 'reading' },
  { label: 'Finished', value: 'finished' },
];
