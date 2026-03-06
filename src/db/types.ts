export type BookStatus = 'queued' | 'reading' | 'finished';

export interface BookDraft {
  title: string;
  author: string;
  status: BookStatus;
}

export interface ChapterDraft {
  title: string;
}

export interface NoteDraft {
  body: string;
}
