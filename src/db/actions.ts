import {
  bookNotesCollection,
  booksCollection,
  chapterNotesCollection,
  chaptersCollection,
  database,
} from './database';
import { cleanText, now } from './helpers';
import { bookNotesQuery, booksQuery, chapterNotesQuery, chaptersQuery } from './queries';
import type { BookDraft, ChapterDraft, NoteDraft } from './types';

const touchBook = async (bookId: string) => {
  const book = await booksCollection().find(bookId);
  await book.update((record) => {
    record.updatedAt = now();
  });
};

const nextChapterPosition = async (bookId: string) => {
  const chapters = await chaptersQuery(bookId).fetch();
  return chapters.length + 1;
};

export async function createBook(draft: BookDraft) {
  let createdId = '';

  await database.write(async () => {
    const created = await booksCollection().create((record) => {
      record.title = cleanText(draft.title, 'Book title');
      record.author = cleanText(draft.author, 'Author');
      record.status = draft.status;
      record.updatedAt = now();
    });

    createdId = created.id;
  });

  return createdId;
}

export async function updateBook(bookId: string, draft: BookDraft) {
  await database.write(async () => {
    const book = await booksCollection().find(bookId);
    await book.update((record) => {
      record.title = cleanText(draft.title, 'Book title');
      record.author = cleanText(draft.author, 'Author');
      record.status = draft.status;
      record.updatedAt = now();
    });
  });
}

export async function deleteBook(bookId: string) {
  await database.write(async () => {
    const book = await booksCollection().find(bookId);
    const chapters = await chaptersQuery(bookId).fetch();
    const bookNotes = await bookNotesQuery(bookId).fetch();
    const chapterNotes = await Promise.all(
      chapters.map((chapter) => chapterNotesQuery(chapter.id).fetch())
    );

    await database.batch(
      ...chapterNotes.flat().map((note) => note.prepareDestroyPermanently()),
      ...bookNotes.map((note) => note.prepareDestroyPermanently()),
      ...chapters.map((chapter) => chapter.prepareDestroyPermanently()),
      book.prepareDestroyPermanently()
    );
  });
}

export async function createChapter(bookId: string, draft: ChapterDraft) {
  let createdId = '';

  await database.write(async () => {
    const position = await nextChapterPosition(bookId);
    const created = await chaptersCollection().create((record) => {
      record.bookId = bookId;
      record.title = cleanText(draft.title, 'Chapter title');
      record.position = position;
      record.updatedAt = now();
    });

    createdId = created.id;
    await touchBook(bookId);
  });

  return createdId;
}

export async function updateChapter(chapterId: string, draft: ChapterDraft) {
  await database.write(async () => {
    const chapter = await chaptersCollection().find(chapterId);
    await chapter.update((record) => {
      record.title = cleanText(draft.title, 'Chapter title');
      record.updatedAt = now();
    });
    await touchBook(chapter.bookId);
  });
}

export async function deleteChapter(chapterId: string) {
  await database.write(async () => {
    const chapter = await chaptersCollection().find(chapterId);
    const notes = await chapterNotesQuery(chapterId).fetch();
    const bookId = chapter.bookId;

    await database.batch(
      ...notes.map((note) => note.prepareDestroyPermanently()),
      chapter.prepareDestroyPermanently()
    );

    await touchBook(bookId);
  });
}

export async function createBookNote(bookId: string, draft: NoteDraft) {
  await database.write(async () => {
    await bookNotesCollection().create((record) => {
      record.bookId = bookId;
      record.body = cleanText(draft.body, 'Book note');
      record.updatedAt = now();
    });

    await touchBook(bookId);
  });
}

export async function updateBookNote(noteId: string, draft: NoteDraft) {
  await database.write(async () => {
    const note = await bookNotesCollection().find(noteId);
    const bookId = note.bookId;
    await note.update((record) => {
      record.body = cleanText(draft.body, 'Book note');
      record.updatedAt = now();
    });
    await touchBook(bookId);
  });
}

export async function deleteBookNote(noteId: string) {
  await database.write(async () => {
    const note = await bookNotesCollection().find(noteId);
    const bookId = note.bookId;
    await note.destroyPermanently();
    await touchBook(bookId);
  });
}

export async function createChapterNote(chapterId: string, draft: NoteDraft) {
  await database.write(async () => {
    const chapter = await chaptersCollection().find(chapterId);
    await chapterNotesCollection().create((record) => {
      record.chapterId = chapterId;
      record.body = cleanText(draft.body, 'Chapter note');
      record.updatedAt = now();
    });
    await touchBook(chapter.bookId);
  });
}

export async function updateChapterNote(noteId: string, draft: NoteDraft) {
  await database.write(async () => {
    const note = await chapterNotesCollection().find(noteId);
    const chapter = await chaptersCollection().find(note.chapterId);
    await note.update((record) => {
      record.body = cleanText(draft.body, 'Chapter note');
      record.updatedAt = now();
    });
    await touchBook(chapter.bookId);
  });
}

export async function deleteChapterNote(noteId: string) {
  await database.write(async () => {
    const note = await chapterNotesCollection().find(noteId);
    const chapter = await chaptersCollection().find(note.chapterId);
    await note.destroyPermanently();
    await touchBook(chapter.bookId);
  });
}

export async function clearLibrary() {
  const books = await booksQuery().fetch();

  for (const book of books) {
    await deleteBook(book.id);
  }
}
