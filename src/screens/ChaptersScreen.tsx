import { useState } from 'react';
import { Alert, Text, TextInput, View } from 'react-native';
import { useDatabase } from '@hypertill/db/react';
import {
  type ChapterDraft,
  type DemoBook,
  type DemoChapter,
  booksQuery,
  chaptersQuery,
  createChapter,
  deleteChapter,
  updateChapter,
} from '../db';
import { useObservableState } from '../hooks/useObservableState';
import { ActionButton, FormCard, ScreenShell } from '../ui/components';
import { styles } from '../ui/styles';
import { formatTimestamp, runWithAlert } from '../ui/utils';

const createChapterForm = (): ChapterDraft => ({
  title: '',
});

interface ChaptersScreenProps {
  bookId: string;
  onBack: () => void;
  onOpenNotes: (bookId: string, chapterId: string | null) => void;
}

export function ChaptersScreen({ bookId, onBack, onOpenNotes }: ChaptersScreenProps) {
  const database = useDatabase();
  const books = useObservableState<DemoBook[]>(
    () => booksQuery().observe(),
    [database],
    []
  );
  const chapters = useObservableState<DemoChapter[]>(
    () => chaptersQuery(bookId).observe(),
    [database, bookId],
    []
  );
  const book = books.find((candidate) => candidate.id === bookId) ?? null;
  const [chapterForm, setChapterForm] = useState<ChapterDraft>(createChapterForm());
  const [editingChapterId, setEditingChapterId] = useState<string | null>(null);

  const resetChapterEditor = () => {
    setEditingChapterId(null);
    setChapterForm(createChapterForm());
  };

  const saveChapter = () =>
    runWithAlert(async () => {
      if (editingChapterId) {
        await updateChapter(editingChapterId, chapterForm);
      } else {
        await createChapter(bookId, chapterForm);
      }
      resetChapterEditor();
    });

  if (!book) {
    return (
      <ScreenShell
        eyebrow="Library"
        title="Book not found"
        description="This book no longer exists. Return to the books screen and choose another one."
        backLabel="Books"
        onBack={onBack}
      >
        <Text style={styles.emptyHint}>The selected book is missing.</Text>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      eyebrow="Chapters"
      title={book.title}
      description="Chapters now live on their own screen. Open the notes screen from here to work on chapter notes."
      backLabel="Books"
      onBack={onBack}
      actions={
        <ActionButton
          label="Book notes"
          tone="primary"
          onPress={() => onOpenNotes(bookId, null)}
        />
      }
    >
      <View style={styles.detailBanner}>
        <Text style={styles.detailBannerTitle}>{book.author}</Text>
        <Text style={styles.detailBannerText}>
          Status: {book.status} · {chapters.length} chapter{chapters.length === 1 ? '' : 's'}
        </Text>
      </View>

      <FormCard
        title={editingChapterId ? 'Update chapter' : 'Add a chapter'}
        subtitle="Create or rename chapters for this book."
      >
        <TextInput
          placeholder="Chapter title"
          placeholderTextColor="#8e857a"
          style={styles.input}
          value={chapterForm.title}
          onChangeText={(title) => setChapterForm({ title })}
        />
        <View style={styles.formActions}>
          <ActionButton
            label={editingChapterId ? 'Save chapter' : 'Add chapter'}
            tone="primary"
            onPress={() => {
              void saveChapter();
            }}
          />
          {editingChapterId ? <ActionButton label="Cancel" onPress={resetChapterEditor} /> : null}
        </View>
      </FormCard>

      <FormCard
        title="Chapter list"
        subtitle="Each chapter opens the notes screen focused on that chapter."
      >
        {chapters.length === 0 ? (
          <Text style={styles.emptyHint}>No chapters yet. Add the first chapter for this book.</Text>
        ) : (
          chapters.map((chapter) => (
            <View key={chapter.id} style={styles.listRow}>
              <View style={styles.listRowCopy}>
                <Text style={styles.listRowTitle}>
                  Chapter {chapter.position}: {chapter.title}
                </Text>
                <Text style={styles.timestamp}>Updated {formatTimestamp(chapter.updatedAt)}</Text>
              </View>
              <View style={styles.inlineActions}>
                <ActionButton
                  label="Notes"
                  tone="primary"
                  onPress={() => onOpenNotes(bookId, chapter.id)}
                />
                <ActionButton
                  label="Edit"
                  onPress={() => {
                    setEditingChapterId(chapter.id);
                    setChapterForm({ title: chapter.title });
                  }}
                />
                <ActionButton
                  label="Delete"
                  tone="danger"
                  onPress={() =>
                    Alert.alert('Delete chapter?', `${chapter.title} and its notes will be removed.`, [
                      { text: 'Cancel', style: 'cancel' },
                      {
                        text: 'Delete',
                        style: 'destructive',
                        onPress: () => {
                          void runWithAlert(async () => {
                            await deleteChapter(chapter.id);
                            if (editingChapterId === chapter.id) {
                              resetChapterEditor();
                            }
                          });
                        },
                      },
                    ])
                  }
                />
              </View>
            </View>
          ))
        )}
      </FormCard>
    </ScreenShell>
  );
}
