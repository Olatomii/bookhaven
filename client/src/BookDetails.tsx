import { BookOpen, FileText, Trash2, X } from 'lucide-react';
import { palette, type Book } from './library-model';

type Props = {
  selected: Book;
  onClose: () => void;
  onRead: () => void;
  onRemoveFile: () => void;
  onEdit: () => void;
  onRemove: () => void;
};

export default function BookDetails({ selected, onClose, onRead, onRemoveFile, onEdit, onRemove }: Props) {
  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="detail panel"
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Book details"
      >
        <button
          className="close icon-button"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={21} />
        </button>
        <div className="detail-head">
          <div
            className="detail-cover"
            style={{
              background: `linear-gradient(145deg, ${palette(selected.title)[0]}, ${palette(selected.title)[1]})`,
            }}
          >
            <span>✦</span>
            <strong>{selected.title}</strong>
            <small>{selected.author}</small>
          </div>
          <div>
            <span className="eyebrow">BOOK DETAILS</span>
            <h2>{selected.title}</h2>
            <p>by {selected.author}</p>
            <span
              className={`badge ${selected.status.toLowerCase().replace(' ', '-')}`}
            >
              {selected.status}
            </span>
          </div>
        </div>
        <div className="detail-meta">
          <div>
            <span>CATEGORY</span>
            <strong>{selected.category || 'Uncategorized'}</strong>
          </div>
          <div>
            <span>ADDED</span>
            <strong>
              {new Date(selected.addedAt).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </strong>
          </div>
        </div>
        {selected.notes && (
          <div className="notes">
            <span>YOUR NOTES</span>
            <p>{selected.notes}</p>
          </div>
        )}
        <div className="file-area">
          <span>EBOOK FILE</span>
          {selected.filePath ? (
            <div className="file-row">
              <FileText size={21} />
              <span title={selected.fileName}>{selected.fileName}</span>
              <button
                className="file-read"
                onClick={onRead}
              >
                <BookOpen size={17} /> Read file
              </button>
              <button
                onClick={onRemoveFile}
                aria-label="Remove ebook file"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ) : (
            <p>
              No file attached yet. Edit this book to upload a PDF or EPUB.
            </p>
          )}
        </div>
        <div className="detail-actions">
          <button className="secondary" onClick={onEdit}>
            Edit book
          </button>
          <button className="danger" onClick={onRemove}>
            <Trash2 size={16} /> Remove
          </button>
        </div>
      </div>
    </div>
  );
}
