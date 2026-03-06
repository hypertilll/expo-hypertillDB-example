import { appSchema, tableSchema } from '@hypertill/db';
import { Tables } from './constants';

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: Tables.books,
      columns: [
        { name: 'title', type: 'string' },
        { name: 'author', type: 'string' },
        { name: 'status', type: 'string' },
        { name: 'updated_at', type: 'number', isIndexed: true },
      ],
    }),
    tableSchema({
      name: Tables.chapters,
      columns: [
        { name: 'book_id', type: 'string', isIndexed: true },
        { name: 'title', type: 'string' },
        { name: 'position', type: 'number' },
        { name: 'updated_at', type: 'number', isIndexed: true },
      ],
    }),
    tableSchema({
      name: Tables.bookNotes,
      columns: [
        { name: 'book_id', type: 'string', isIndexed: true },
        { name: 'body', type: 'string' },
        { name: 'updated_at', type: 'number', isIndexed: true },
      ],
    }),
    tableSchema({
      name: Tables.chapterNotes,
      columns: [
        { name: 'chapter_id', type: 'string', isIndexed: true },
        { name: 'body', type: 'string' },
        { name: 'updated_at', type: 'number', isIndexed: true },
      ],
    }),
  ],
});
