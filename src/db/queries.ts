import { Q } from '@hypertill/db';
import {
  bookNotesCollection,
  booksCollection,
  chapterNotesCollection,
  chaptersCollection,
} from './database';

export const booksQuery = () => booksCollection().query(Q.sortBy('updated_at', Q.desc));

export const chaptersQuery = (bookId: string) =>
  chaptersCollection().query(Q.where('book_id', bookId), Q.sortBy('position', Q.asc));

export const bookNotesQuery = (bookId: string) =>
  bookNotesCollection().query(Q.where('book_id', bookId), Q.sortBy('updated_at', Q.desc));

export const chapterNotesQuery = (chapterId: string) =>
  chapterNotesCollection().query(Q.where('chapter_id', chapterId), Q.sortBy('updated_at', Q.desc));
