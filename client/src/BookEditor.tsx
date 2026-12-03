import { useRef, type FormEvent } from 'react';
import { CloudUpload, X } from 'lucide-react';
import { filters, type Book, type Form, type Status } from './library-model';

type Props = {
  editing: Book | null;
  form: Form;
  setForm: (value: Form) => void;
  pendingFile: File | null;
  chooseFile: (file: File | undefined) => void;
  saving: boolean;
  formError: string;
  save: (event: FormEvent) => Promise<void>;
  onClose: () => void;
};

export default function BookEditor({ editing, form, setForm, pendingFile, chooseFile, saving, formError, save, onClose }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  return (
    <div className="overlay" onClick={() => !saving && onClose()}>
      <div
        className="form-panel panel"
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={editing ? 'Edit book' : 'Add a book'}
      >
        <button
          className="close icon-button"
          onClick={onClose}
          disabled={saving}
          aria-label="Close"
        >
          <X size={21} />
        </button>
        <span className="eyebrow">YOUR COLLECTION</span>
        <h2>{editing ? 'Edit this book' : 'Add a new book'}</h2>
        <p className="form-intro">
          {editing
            ? 'Update the details on your shelf.'
            : 'Give this story a place on your shelf.'}
        </p>
        <form onSubmit={save}>
          <div className="field">
            <label htmlFor="title">
              Book title <b>*</b>
            </label>
            <input
              id="title"
              autoFocus
              value={form.title}
              maxLength={160}
              onChange={e => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. The Midnight Library"
            />
          </div>
          <div className="field">
            <label htmlFor="author">
              Author <b>*</b>
            </label>
            <input
              id="author"
              value={form.author}
              maxLength={120}
              onChange={e => setForm({ ...form, author: e.target.value })}
              placeholder="e.g. Matt Haig"
            />
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="category">Category</label>
              <input
                id="category"
                value={form.category}
                maxLength={80}
                onChange={e =>
                  setForm({ ...form, category: e.target.value })
                }
                placeholder="Fiction, History…"
              />
            </div>
            <div className="field">
              <label htmlFor="status">Reading status</label>
              <select
                id="status"
                value={form.status}
                onChange={e =>
                  setForm({ ...form, status: e.target.value as Status })
                }
              >
                {filters.slice(1).map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="notes">
              Your notes <span>(optional)</span>
            </label>
            <textarea
              id="notes"
              rows={3}
              value={form.notes}
              maxLength={2000}
              onChange={e => setForm({ ...form, notes: e.target.value })}
              placeholder="A thought, a quote, or why you picked it up…"
            />
          </div>
          <div className="field">
            <label>
              Ebook file <span>(optional, PDF or EPUB under 3 MB)</span>
            </label>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.epub,application/pdf,application/epub+zip"
              hidden
              onChange={e => chooseFile(e.target.files?.[0])}
            />
            <button
              type="button"
              className="upload-box"
              onClick={() => fileRef.current?.click()}
            >
              <CloudUpload size={22} />
              <span>
                {pendingFile
                  ? pendingFile.name
                  : editing?.fileName
                    ? `Replace ${editing.fileName}`
                    : 'Choose a file to attach'}
              </span>
            </button>
          </div>
          {formError && (
            <div className="alert" role="alert">
              {formError}
            </div>
          )}
          <div className="form-actions">
            <button
              type="button"
              className="secondary"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>
            <button type="submit" className="primary" disabled={saving}>
              {saving
                ? 'Saving…'
                : editing
                  ? 'Save changes'
                  : 'Add to library'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
