import {
  bookNotesCollection,
  booksCollection,
  chapterNotesCollection,
  chaptersCollection,
  database,
} from './database';
import { now } from './helpers';
import { booksQuery } from './queries';

export async function seedSampleLibrary() {
  let firstBookId = '';

  await database.write(async () => {
    const existingBooks = await booksQuery().fetch();
    if (existingBooks.length > 0) {
      firstBookId = existingBooks[0].id;
      return;
    }

    const createdAt = now();
    const dune = await booksCollection().create((record) => {
      record.title = 'Dune';
      record.author = 'Frank Herbert';
      record.status = 'reading';
      record.updatedAt = createdAt;
    });
    firstBookId = dune.id;

    const hyperion = await booksCollection().create((record) => {
      record.title = 'Hyperion';
      record.author = 'Dan Simmons';
      record.status = 'queued';
      record.updatedAt = createdAt - 1000;
    });

    const duneChapter = await chaptersCollection().create((record) => {
      record.bookId = dune.id;
      record.title = 'Arrival on Arrakis';
      record.position = 1;
      record.updatedAt = createdAt;
    });

    await chaptersCollection().create((record) => {
      record.bookId = dune.id;
      record.title = 'The Gom Jabbar';
      record.position = 2;
      record.updatedAt = createdAt;
    });

    await bookNotesCollection().create((record) => {
      record.bookId = dune.id;
      record.body = 'Watch how prophecy, empire, and ecology stack together.';
      record.updatedAt = createdAt;
    });

    await chapterNotesCollection().create((record) => {
      record.chapterId = duneChapter.id;
      record.body = 'Strong opening. It teaches the stakes without a giant info dump.';
      record.updatedAt = createdAt;
    });

    await bookNotesCollection().create((record) => {
      record.bookId = hyperion.id;
      record.body = 'Queued because the structure is very different from Dune.';
      record.updatedAt = createdAt - 1000;
    });
  });

  return firstBookId;
}
