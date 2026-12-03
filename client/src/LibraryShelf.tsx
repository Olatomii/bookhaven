import { BookOpen, ChevronDown, CirclePlus, FileText, MoreHorizontal, Search, SlidersHorizontal, X } from 'lucide-react';
import { palette, type Book, type Status } from './library-model';

type Props = {
  visible: Book[];
  filter: 'All books' | Status;
  search: string;
  setSearch: (value: string) => void;
  sort: string;
  setSort: (value: string) => void;
  loading: boolean;
  isInitialLoad: boolean;
  cursor: string | null;
  error: string;
  onDismissError: () => void;
  onAdd: () => void;
  onSelect: (book: Book) => void;
  onLoadMore: (cursor: string) => void;
};

export default function LibraryShelf({ visible, filter, search, setSearch, sort, setSort, loading, isInitialLoad, cursor, error, onDismissError, onAdd, onSelect, onLoadMore }: Props) {
  return (
    <>
      <div className="section-head">
        <div>
          <span className="eyebrow">BROWSE THE SHELVES</span>
          <h2>{filter === 'All books' ? 'The collection' : filter}</h2>
        </div>
        <span className="result-count">
          {visible.length} {visible.length === 1 ? 'book' : 'books'}
        </span>
      </div>
      <div className="toolbar">
        <label className="search">
          <Search size={19} />
          <input
            placeholder="Search titles, authors, categories…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search books"
          />
        </label>
        <div className="sort">
          <SlidersHorizontal size={17} />
          <select
            aria-label="Sort books"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option>Newest first</option>
            <option>Title A–Z</option>
            <option>Author A–Z</option>
          </select>
          <ChevronDown size={15} />
        </div>
      </div>
      {error && (
        <div className="alert inline" role="alert">
          {error}
          <button onClick={onDismissError} aria-label="Dismiss error">
            <X size={16} />
          </button>
        </div>
      )}
      {isInitialLoad ? (
        <div className="empty">
          <p>Loading your collection…</p>
        </div>
      ) : visible.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">
            <BookOpen size={30} />
          </div>
          <h3>
            {search || filter !== 'All books'
              ? 'No books found'
              : 'Your story starts here'}
          </h3>
          <p>
            {search || filter !== 'All books'
              ? 'Try a different search or shelf.'
              : 'Add your first book to begin building your collection.'}
          </p>
          {!search && filter === 'All books' && (
            <button className="primary" onClick={onAdd}>
              <CirclePlus size={17} /> Add your first book
            </button>
          )}
        </div>
      ) : (
        <div className="grid">
          {visible.map(book => {
            const [dark, light] = palette(book.title);
            return (
              <article className="book-card" key={book.id}>
                <button
                  className="cover"
                  style={{
                    background: `linear-gradient(145deg, ${dark}, ${light})`,
                  }}
                  onClick={() => onSelect(book)}
                  aria-label={`View ${book.title}`}
                >
                  <span className="cover-ornament">✦</span>
                  <span className="cover-title">{book.title}</span>
                  <span className="cover-line" />
                  <span className="cover-author">{book.author}</span>
                </button>
                <div className="card-info">
                  <div className="card-top">
                    <span
                      className={`badge ${book.status.toLowerCase().replace(' ', '-')}`}
                    >
                      {book.status}
                    </span>
                    <button
                      className="dots"
                      onClick={() => onSelect(book)}
                      aria-label={`Details for ${book.title}`}
                    >
                      <MoreHorizontal size={20} />
                    </button>
                  </div>
                  <button
                    className="card-title"
                    onClick={() => onSelect(book)}
                  >
                    {book.title}
                  </button>
                  <p>{book.author}</p>
                  <div className="card-footer">
                    <span>{book.category || 'Uncategorized'}</span>
                    {book.filePath && (
                      <FileText size={15} aria-label="Ebook attached" />
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
      {cursor && (
        <button
          className="load-more"
          disabled={loading}
          onClick={() => onLoadMore(cursor)}
        >
          {loading ? 'Loading…' : 'Load more books'}
        </button>
      )}
    </>
  );
}
