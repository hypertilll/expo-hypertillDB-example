import { of } from 'rxjs';
import { useEffect, useState } from 'react';
import { Alert, Text, TextInput, View } from 'react-native';
import { useDatabase } from '@hypertill/db/react';
import {
  type DemoBook,
  type DemoBookNote,
  type DemoChapter,
  type DemoChapterNote,
  type NoteDraft,
  bookNotesQuery,
  booksQuery,
  chapterNotesQuery,
  chaptersQuery,
  createBookNote,
  createChapterNote,
  deleteBookNote,
  deleteChapterNote,
  updateBookNote,
  updateChapterNote,
} from '../db';
import { useObservableState } from '../hooks/useObservableState';
import { ActionButton, FormCard, PillButton, ScreenShell } from '../ui/components';
import { styles } from '../ui/styles';
import { formatTimestamp, runWithAlert } from '../ui/utils';

const createNoteForm = (): NoteDraft => ({
  body: '',
});

function NoteEditor({
  title,
  value,
  onChange,
  onSave,
  onCancel,
  saveLabel,
}: {
  title: string;
  value: string;
  onChange: (value: string) => void;
  onSave: () => void;
  onCancel?: () => void;
  saveLabel: string;
}) {
  return (
    <View style={styles.noteComposer}>
      <Text style={styles.subsectionTitle}>{title}</Text>
      <TextInput
        multiline
        placeholder="Write a note worth keeping."
        placeholderTextColor="#8e857a"
        style={[styles.input, styles.multilineInput]}
        value={value}
        onChangeText={onChange}
      />
      <View style={styles.formActions}>
        <ActionButton label={saveLabel} tone="primary" onPress={onSave} />
        {onCancel ? <ActionButton label="Cancel" onPress={onCancel} /> : null}
      </View>
    </View>
  );
}

function NoteRow({
  body,
  updatedAt,
  onEdit,
  onDelete,
}: {
  body: string;
  updatedAt: number;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <View style={styles.noteRow}>
      <Text style={styles.noteBody}>{body}</Text>
      <Text style={styles.timestamp}>{formatTimestamp(updatedAt)}</Text>
      <View style={styles.inlineActions}>
        <ActionButton label="Edit" onPress={onEdit} />
        <ActionButton label="Delete" tone="danger" onPress={onDelete} />
      </View>
    </View>
  );
}

interface NotesScreenProps {
  bookId: string;
  initialChapterId: string | null;
  onBack: () => void;
  onOpenChapters: (bookId: string) => void;
}

export function NotesScreen({
  bookId,
  initialChapterId,
  onBack,
  onOpenChapters,
}: NotesScreenProps) {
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
  const bookNotes = useObservableState<DemoBookNote[]>(
    () => bookNotesQuery(bookId).observe(),
    [database, bookId],
    []
  );
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(initialChapterId);
  const chapterNotes = useObservableState<DemoChapterNote[]>(
    () =>
      selectedChapterId
        ? chapterNotesQuery(selectedChapterId).observe()
        : of([] as DemoChapterNote[]),
    [database, selectedChapterId],
    []
  );
  const book = books.find((candidate) => candidate.id === bookId) ?? null;
  const selectedChapter = chapters.find((chapter) => chapter.id === selectedChapterId) ?? null;
  const [bookNoteDraft, setBookNoteDraft] = useState<NoteDraft>(createNoteForm());
  const [chapterNoteDraft, setChapterNoteDraft] = useState<NoteDraft>(createNoteForm());
  const [editingBookNoteId, setEditingBookNoteId] = useState<string | null>(null);
  const [editingChapterNoteId, setEditingChapterNoteId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedChapterId(initialChapterId);
  }, [bookId, initialChapterId]);

  useEffect(() => {
    if (selectedChapterId && !chapters.some((chapter) => chapter.id === selectedChapterId)) {
      setSelectedChapterId(null);
      setEditingChapterNoteId(null);
      setChapterNoteDraft(createNoteForm());
    }
  }, [chapters, selectedChapterId]);

  const resetBookNoteEditor = () => {
    setEditingBookNoteId(null);
    setBookNoteDraft(createNoteForm());
  };

  const resetChapterNoteEditor = () => {
    setEditingChapterNoteId(null);
    setChapterNoteDraft(createNoteForm());
  };

  const saveBookNote = () =>
    runWithAlert(async () => {
      if (editingBookNoteId) {
        await updateBookNote(editingBookNoteId, bookNoteDraft);
      } else {
        await createBookNote(bookId, bookNoteDraft);
      }
      resetBookNoteEditor();
    });

  const saveChapterNote = () =>
    runWithAlert(async () => {
      if (!selectedChapterId) {
        throw new Error('Choose a chapter before saving chapter notes.');
      }

      if (editingChapterNoteId) {
        await updateChapterNote(editingChapterNoteId, chapterNoteDraft);
      } else {
        await createChapterNote(selectedChapterId, chapterNoteDraft);
      }
      resetChapterNoteEditor();
    });

  if (!book) {
    return (
      <ScreenShell
        eyebrow="Notes"
        title="Book not found"
        description="This book no longer exists. Return to the books screen and choose another one."
        backLabel="Back"
        onBack={onBack}
      >
        <Text style={styles.emptyHint}>The selected book is missing.</Text>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      eyebrow="Notes"
      title={book.title}
      description="Notes now live on their own screen. You can manage book notes and, when needed, chapter notes from here."
      backLabel="Back"
      onBack={onBack}
      actions={
        <ActionButton
          label="Manage chapters"
          tone="primary"
          onPress={() => onOpenChapters(bookId)}
        />
      }
    >
      <View style={styles.detailBanner}>
        <Text style={styles.detailBannerTitle}>{book.author}</Text>
        <Text style={styles.detailBannerText}>
          Status: {book.status} · {bookNotes.length} book note{bookNotes.length === 1 ? '' : 's'}
        </Text>
      </View>

      <FormCard
        title="Choose note scope"
        subtitle="Switch between book-level notes and chapter-specific notes."
      >
        <View style={styles.pillRow}>
          <PillButton
            label="Book notes only"
            active={selectedChapterId === null}
            onPress={() => {
              setSelectedChapterId(null);
              resetChapterNoteEditor();
            }}
          />
          {chapters.map((chapter) => (
            <PillButton
              key={chapter.id}
              label={`Chapter ${chapter.position}`}
              active={selectedChapterId === chapter.id}
              onPress={() => {
                setSelectedChapterId(chapter.id);
                resetChapterNoteEditor();
              }}
            />
          ))}
        </View>
      </FormCard>

      <FormCard title="Book notes" subtitle="These notes belong to the whole book.">
        <NoteEditor
          title={editingBookNoteId ? 'Update book note' : 'Add a book note'}
          value={bookNoteDraft.body}
          onChange={(body) => setBookNoteDraft({ body })}
          onSave={() => {
            void saveBookNote();
          }}
          onCancel={editingBookNoteId ? resetBookNoteEditor : undefined}
          saveLabel={editingBookNoteId ? 'Save book note' : 'Add book note'}
        />
        {bookNotes.length === 0 ? (
          <Text style={styles.emptyHint}>No book notes yet.</Text>
        ) : (
          bookNotes.map((note) => (
            <NoteRow
              key={note.id}
              body={note.body}
              updatedAt={note.updatedAt}
              onEdit={() => {
                setEditingBookNoteId(note.id);
                setBookNoteDraft({ body: note.body });
              }}
              onDelete={() =>
                Alert.alert('Delete book note?', note.body, [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                      void runWithAlert(async () => {
                        await deleteBookNote(note.id);
                        if (editingBookNoteId === note.id) {
                          resetBookNoteEditor();
                        }
                      });
                    },
                  },
                ])
              }
            />
          ))
        )}
      </FormCard>

      <FormCard
        title={selectedChapter ? `Chapter notes: ${selectedChapter.title}` : 'Chapter notes'}
        subtitle="Pick a chapter above to work on chapter-specific notes."
      >
        {selectedChapter ? (
          <>
            <NoteEditor
              title={editingChapterNoteId ? 'Update chapter note' : 'Add a chapter note'}
              value={chapterNoteDraft.body}
              onChange={(body) => setChapterNoteDraft({ body })}
              onSave={() => {
                void saveChapterNote();
              }}
              onCancel={editingChapterNoteId ? resetChapterNoteEditor : undefined}
              saveLabel={editingChapterNoteId ? 'Save chapter note' : 'Add chapter note'}
            />
            {chapterNotes.length === 0 ? (
              <Text style={styles.emptyHint}>No notes for this chapter yet.</Text>
            ) : (
              chapterNotes.map((note) => (
                <NoteRow
                  key={note.id}
                  body={note.body}
                  updatedAt={note.updatedAt}
                  onEdit={() => {
                    setEditingChapterNoteId(note.id);
                    setChapterNoteDraft({ body: note.body });
                  }}
                  onDelete={() =>
                    Alert.alert('Delete chapter note?', note.body, [
                      { text: 'Cancel', style: 'cancel' },
                      {
                        text: 'Delete',
                        style: 'destructive',
                        onPress: () => {
                          void runWithAlert(async () => {
                            await deleteChapterNote(note.id);
                            if (editingChapterNoteId === note.id) {
                              resetChapterNoteEditor();
                            }
                          });
                        },
                      },
                    ])
                  }
                />
              ))
            )}
          </>
        ) : chapters.length === 0 ? (
          <Text style={styles.emptyHint}>Add a chapter first, then return here to write chapter notes.</Text>
        ) : (
          <Text style={styles.emptyHint}>Select a chapter above to see and edit its notes.</Text>
        )}
      </FormCard>
    </ScreenShell>
  );
}
