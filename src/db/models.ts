import { Model, Query, Relation } from '@hypertill/db';
import { children, field, relation, text } from '@hypertill/db/decorators';
import { Tables } from './constants';
import type { BookStatus } from './types';

export class Book extends Model {
  static table = Tables.books;
  static associations = {
    [Tables.chapters]: { type: 'has_many', foreignKey: 'book_id' },
    [Tables.bookNotes]: { type: 'has_many', foreignKey: 'book_id' },
  } as const;

  @text('title') title!: string;
  @text('author') author!: string;
  @text('status') status!: BookStatus;
  @field('updated_at') updatedAt!: number;
  @children(Tables.chapters) chapters!: Query<Chapter>;
  @children(Tables.bookNotes) notes!: Query<BookNote>;
}

export class Chapter extends Model {
  static table = Tables.chapters;
  static associations = {
    [Tables.books]: { type: 'belongs_to', key: 'book_id' },
    [Tables.chapterNotes]: { type: 'has_many', foreignKey: 'chapter_id' },
  } as const;

  @field('book_id') bookId!: string;
  @text('title') title!: string;
  @field('position') position!: number;
  @field('updated_at') updatedAt!: number;
  @relation(Tables.books, 'book_id') book!: Relation<Book>;
  @children(Tables.chapterNotes) notes!: Query<ChapterNote>;
}

export class BookNote extends Model {
  static table = Tables.bookNotes;
  static associations = {
    [Tables.books]: { type: 'belongs_to', key: 'book_id' },
  } as const;

  @field('book_id') bookId!: string;
  @text('body') body!: string;
  @field('updated_at') updatedAt!: number;
  @relation(Tables.books, 'book_id') book!: Relation<Book>;
}

export class ChapterNote extends Model {
  static table = Tables.chapterNotes;
  static associations = {
    [Tables.chapters]: { type: 'belongs_to', key: 'chapter_id' },
  } as const;

  @field('chapter_id') chapterId!: string;
  @text('body') body!: string;
  @field('updated_at') updatedAt!: number;
  @relation(Tables.chapters, 'chapter_id') chapter!: Relation<Chapter>;
}

export const modelClasses = [Book, Chapter, BookNote, ChapterNote];

export type DemoBook = Book;
export type DemoChapter = Chapter;
export type DemoBookNote = BookNote;
export type DemoChapterNote = ChapterNote;
