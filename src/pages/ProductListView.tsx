import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import type { Book } from '../types';
import ProductForm from '../components/ProductForm';

interface Props {
  user: User | null;
}

export default function ProductListView({ user }: Props) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Book | null>(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  async function fetchBooks() {
    setLoading(true);
    setError(null);

    // TODO: Replace 'products' with your actual table name, and replace
    // Product with your type. Order however makes sense for your data.
    //
    const { data, error } = await supabase
       .from('books')
       .select('*')
       .order('created_at', { ascending: false });
    
     if (error) setError(error.message);
     else setBooks(data ?? []);

    setLoading(false);
  }

  async function handleAdd(data: Partial<Book>) {
    if (!user) return;

    // TODO: Insert into your table. Remember to include user_id so your
    // RLS policy can check ownership on later updates/deletes.
    //
     const { error } = await supabase
       .from('books')
       .insert([{ ...data, user_id: user.id }]);
    //
     if (error) { alert(error.message); return; }
     setShowForm(false);
     fetchBooks();

    console.log('Add:', data);
  }

  async function handleEdit(data: Partial<Book>) {
    if (!editing) return;

    // TODO: Update the row by id.
    //
     const { error } = await supabase
       .from('books')
       .update(data)
       .eq('id', editing.id);
    //
     if (error) { alert(error.message); return; }
     setEditing(null);
     fetchBooks();

    console.log('Edit:', editing.id, data);
  }

  async function handleDelete(id: number) {
    if (!window.confirm('Delete this item? This cannot be undone.')) return;

    // TODO: Delete the row by id.
    //
     const { error } = await supabase.from('books').delete().eq('id', id);
     if (error) { alert(error.message); return; }
     fetchBooks();

    console.log('Delete:', id);
  }

  if (loading) return <p>Loading books...</p>;
  if (error) return <p className="error">Failed to load: {error}</p>;

  if (showForm || editing) {
    return (
      <ProductForm
        book={editing}
        onSave={editing ? handleEdit : handleAdd}
        onCancel={() => {
          setShowForm(false);
          setEditing(null);
        }}
      />
    );
  }

  return (
    <div>
      {!user && (
        <p style={{ color: 'var(--muted)', marginBottom: 12}}>
          Viewing as a guest? Why not <strong>sign in</strong> so you can add your own books!
        </p>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <h1 style={{ flex: 1 }}>Books</h1>
        {/* Only signed-in users see the Add button. RLS enforces the real rule
            at the database level — this UI check just hides the affordance. */}
        {user && (
          <button className="primary" onClick={() => setShowForm(true)}>
            + Add New
          </button>
        )}
      </div>

      {books.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>
          No books yet. {user ? 'Click “Add New” to create one.' : 'Sign in to add the first one.'}
        </p>
      ) : (
        books.map((b) => (
          <div key={b.id} className="card">
            {/* TODO: Render all of your fields here.
                Example:
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <p>Platform: {p.platform} · Rating: {p.rating}/10</p>
            */}
            <h3>{b.title}</h3>
            <p>{b.author} · {b.genre}</p>
            <p><strong>Rating:</strong> {b.rating ?? '-'}/10</p>

            {b.highlight && <p><em>{b.highlight}</em></p>}
            <p><strong>Pages:</strong>  {b.page_count}</p>
            <p><strong>Status:</strong>  {b.reading_status}</p>
            <p><strong>Theme:</strong>  {b.theme}</p>

            {user && (
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <button onClick={() => setEditing(b)}>Edit</button>
                <button className="danger" onClick={() => handleDelete(b.id)}>
                  Delete
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
