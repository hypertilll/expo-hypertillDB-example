import { startTransition, useState } from 'react';
import { Alert, Text, TextInput, View } from 'react-native';
import type { Database } from '@hypertill/db';
import { useDatabase } from '@hypertill/db/react';
import {
  type BookDraft,
  type DemoBook,
  type DemoTable,
  Tables,
  booksQuery,
  clearLibrary,
  createBook,
  deleteBook,
  seedSampleLibrary,
  updateBook,
} from '../db';
import { useObservableState } from '../hooks/useObservableState';
import { ActionButton, FormCard, ScreenShell, StatusPicker, SummaryPill } from '../ui/components';
import { styles } from '../ui/styles';
import { formatTimestamp, runWithAlert } from '../ui/utils';

const createBookForm = (): BookDraft => ({
  title: '',
  author: '',
  status: 'reading',
});

function useBooks(database: Database) {
  return useObservableState<DemoBook[]>(
    () => booksQuery().observe(),
    [database],
    []
  );
}

function useCount(database: Database, tableName: DemoTable) {
  return useObservableState<number>(
    () => database.collections.get(tableName).query().observeCount(),
    [database, tableName],
    0
  );
}

interface BooksScreenProps {
  onOpenChapters: (bookId: string) => void;
  onOpenNotes: (bookId: string) => void;
}

export function BooksScreen({ onOpenChapters, onOpenNotes }: BooksScreenProps) {
  const database = useDatabase();
  const books = useBooks(database);
  const chapterCount = useCount(database, Tables.chapters);
  const bookNoteCount = useCount(database, Tables.bookNotes);
  const chapterNoteCount = useCount(database, Tables.chapterNotes);
  const [bookForm, setBookForm] = useState<BookDraft>(createBookForm());
  const [editingBookId, setEditingBookId] = useState<string | null>(null);

  const resetBookEditor = () => {
    setEditingBookId(null);
    setBookForm(createBookForm());
  };

  const saveBook = () =>
    runWithAlert(async () => {
      if (editingBookId) {
        await updateBook(editingBookId, bookForm);
      } else {
        await createBook(bookForm);
      }
      resetBookEditor();
    });

  return (
    <ScreenShell
      eyebrow="Library"
      title="Books"
      description="Start with books, then open a separate chapters screen or notes screen for each one."
      actions={
        <View style={styles.formActions}>
          <ActionButton
            label="Load sample library"
            tone="primary"
            onPress={() =>
              void runWithAlert(async () => {
                await seedSampleLibrary();
              })
            }
          />
          <ActionButton
            label="Clear library"
            tone="danger"
            onPress={() =>
              Alert.alert('Delete every book?', 'This wipes the entire local demo library.', [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Delete all',
                  style: 'destructive',
                  onPress: () => {
                    void runWithAlert(async () => {
                      await clearLibrary();
                      resetBookEditor();
                    });
                  },
                },
              ])
            }
          />
        </View>
      }
    >
      <View style={styles.summaryRow}>
        <SummaryPill label="Books" value={books.length} />
        <SummaryPill label="Chapters" value={chapterCount} />
        <SummaryPill label="Notes" value={bookNoteCount + chapterNoteCount} />
      </View>

      <FormCard
        title={editingBookId ? 'Update book' : 'Add a new book'}
        subtitle="Books live on their own screen now. Create one here, then open its chapters or notes."
      >
        <TextInput
          placeholder="Book title"
          placeholderTextColor="#8e857a"
          style={styles.input}
          value={bookForm.title}
          onChangeText={(title) => setBookForm((current) => ({ ...current, title }))}
        />
        <TextInput
          placeholder="Author"
          placeholderTextColor="#8e857a"
          style={styles.input}
          value={bookForm.author}
          onChangeText={(author) => setBookForm((current) => ({ ...current, author }))}
        />
        <StatusPicker
          value={bookForm.status}
          onChange={(status) => setBookForm((current) => ({ ...current, status }))}
        />
        <View style={styles.formActions}>
          <ActionButton
            label={editingBookId ? 'Save book' : 'Add book'}
            tone="primary"
            onPress={() => {
              void saveBook();
            }}
          />
          {editingBookId ? <ActionButton label="Cancel" onPress={resetBookEditor} /> : null}
        </View>
      </FormCard>

      <FormCard
        title="Book shelf"
        subtitle="Each book row links to a dedicated chapters screen and a dedicated notes screen."
      >
        {books.length === 0 ? (
          <Text style={styles.emptyHint}>No books yet. Add one or load the sample library.</Text>
        ) : (
          books.map((book) => (
            <View key={book.id} style={styles.listRow}>
              <View style={styles.listRowHeader}>
                <View style={styles.listRowCopy}>
                  <Text style={styles.listRowTitle}>{book.title}</Text>
                  <Text style={styles.listRowMeta}>
                    {book.author} · {book.status}
                  </Text>
                  <Text style={styles.timestamp}>Updated {formatTimestamp(book.updatedAt)}</Text>
                </View>
                <View style={styles.inlineActions}>
                  <ActionButton
                    label="Chapters"
                    tone="primary"
                    onPress={() => startTransition(() => onOpenChapters(book.id))}
                  />
                  <ActionButton
                    label="Notes"
                    onPress={() => startTransition(() => onOpenNotes(book.id))}
                  />
                  <ActionButton
                    label="Edit"
                    onPress={() => {
                      setEditingBookId(book.id);
                      setBookForm({
                        title: book.title,
                        author: book.author,
                        status: book.status,
                      });
                    }}
                  />
                  <ActionButton
                    label="Delete"
                    tone="danger"
                    onPress={() =>
                      Alert.alert('Delete book?', `${book.title} and all of its chapters and notes will be removed.`, [
                        { text: 'Cancel', style: 'cancel' },
                        {
                          text: 'Delete',
                          style: 'destructive',
                          onPress: () => {
                            void runWithAlert(async () => {
                              await deleteBook(book.id);
                              if (editingBookId === book.id) {
                                resetBookEditor();
                              }
                            });
                          },
                        },
                      ])
                    }
                  />
                </View>
              </View>
            </View>
          ))
        )}
      </FormCard>
    </ScreenShell>
  );
}
