import { useState } from 'react';
import type { Book } from '../types';

interface Props {
  book: Book | null;
  onSave: (data: Partial<Book>) => void;
  onCancel: () => void;
}

export default function ProductForm({ book, onSave, onCancel }: Props) {
  // TODO: Add one useState per field in your Product type. When editing, seed
  // each state value from `product` so the form is pre-populated.
  //
  // Example:
  const [title, setTitle] = useState(book?.title ?? '');
  const [author, setAuthor] = useState(book?.author ?? '');
  const [genre, setGenre] = useState(book?.genre ?? '');
  const [highlight, setHighlight] = useState(book?.highlight ?? '');
  const [rating, setRating] = useState<number | null>(book?.rating ?? null);
  const [theme, setTheme] = useState(book?.theme ?? '');
  const [pageCount, setPageCount] = useState<number | null>(book?.page_count ?? null);
  const [readingStatus, setReadingStatus] = useState<Book['reading_status']>(
    book?.reading_status ?? 'interested'
  );
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    // TODO: Validate required fields, then call onSave with them.
    //
    if (!title.trim() || !author.trim()) {
       setError('Title and author are required');
       return;
     }
     onSave({ title, author, genre, highlight: highlight || null, rating: rating ?? null, page_count: pageCount ?? null, reading_status: readingStatus, theme: theme || null });
  }

  return (
    <div>
      <h2>{book ? 'Edit Book' : 'Add New Book'}</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} style={{ maxWidth: 520 }}>

            <label>
              *Title
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </label>

            <label>
              *Author
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
              />
            </label>

            <label>
              Genre
              <input
                type="text"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
              />
            </label>

            <label>
              Highlight
              <input
                type="text"
                value={highlight}
                onChange={(e) => setHighlight(e.target.value)}
              />
            </label>

            <label>
              Theme
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              />
            </label>

            <label>
              Page Count
              <input
                type="number"
                value={pageCount ?? ''}
                onChange={(e) => setPageCount(e.target.value === '' ? null : Number(e.target.value))}
              />
            </label>

            <label>
              Reading Status
              <select
                value={readingStatus}
                onChange={(e) => setReadingStatus(e.target.value as Book['reading_status'])}
            >
              <option value="interested">Interested</option>
              <option value="reading">Reading</option>
              <option value="finished">Finished</option>
            </select>
            </label>

            <label>
              Rating (0-10)
              <input
                type="number"
                min={0}
                max={10}
                value={rating ?? ''}
                onChange={(e) => setRating(e.target.value === '' ? null : Number(e.target.value))}
              />
            </label>

        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="primary" type="submit">
            {book ? 'Save Changes' : 'Add Book'}
          </button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
