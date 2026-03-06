import { Database } from '@hypertill/db';
import SQLiteAdapter from '@hypertill/db/adapters/sqlite';
import { Tables } from './constants';
import { Book, BookNote, Chapter, ChapterNote, modelClasses } from './models';
import { schema } from './schema';

const adapter = new SQLiteAdapter({
  schema,
  jsi: true,
  onSetUpError: (error) => {
    console.error('Hypertill DB setup failed', error);
  },
});

export const database = new Database({
  adapter,
  modelClasses,
});

export const booksCollection = () => database.collections.get<Book>(Tables.books);
export const chaptersCollection = () => database.collections.get<Chapter>(Tables.chapters);
export const bookNotesCollection = () => database.collections.get<BookNote>(Tables.bookNotes);
export const chapterNotesCollection = () =>
  database.collections.get<ChapterNote>(Tables.chapterNotes);
