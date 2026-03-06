import { StatusBar } from 'expo-status-bar';
import { startTransition, useState } from 'react';
import { BooksScreen } from './screens/BooksScreen';
import { ChaptersScreen } from './screens/ChaptersScreen';
import { NotesScreen } from './screens/NotesScreen';

type DemoRoute =
  | { name: 'books' }
  | { name: 'chapters'; bookId: string }
  | { name: 'notes'; bookId: string; chapterId: string | null; origin: 'books' | 'chapters' };

export function BookReaderDemo() {
  const [route, setRoute] = useState<DemoRoute>({ name: 'books' });

  const openBooks = () => {
    startTransition(() => {
      setRoute({ name: 'books' });
    });
  };

  const openChapters = (bookId: string) => {
    startTransition(() => {
      setRoute({ name: 'chapters', bookId });
    });
  };

  const openNotes = (
    bookId: string,
    chapterId: string | null,
    origin: 'books' | 'chapters'
  ) => {
    startTransition(() => {
      setRoute({ name: 'notes', bookId, chapterId, origin });
    });
  };

  return (
    <>
      <StatusBar style="dark" />
      {route.name === 'books' ? (
        <BooksScreen
          onOpenChapters={openChapters}
          onOpenNotes={(bookId) => openNotes(bookId, null, 'books')}
        />
      ) : null}
      {route.name === 'chapters' ? (
        <ChaptersScreen
          key={route.bookId}
          bookId={route.bookId}
          onBack={openBooks}
          onOpenNotes={(bookId, chapterId) => openNotes(bookId, chapterId, 'chapters')}
        />
      ) : null}
      {route.name === 'notes' ? (
        <NotesScreen
          key={`${route.bookId}:${route.chapterId ?? 'book'}:${route.origin}`}
          bookId={route.bookId}
          initialChapterId={route.chapterId}
          onBack={() => {
            if (route.origin === 'chapters') {
              openChapters(route.bookId);
              return;
            }

            openBooks();
          }}
          onOpenChapters={openChapters}
        />
      ) : null}
    </>
  );
}
