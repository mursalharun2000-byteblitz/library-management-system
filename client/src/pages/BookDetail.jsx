import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadBook() {
      setLoading(true);
      setError('');

      try {
        const res = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(
            res.status === 404
              ? 'Book not found.'
              : `Failed to load book details (${res.status}).`
          );
        }
        const data = await res.json();
        setBook(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Unable to fetch book details.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadBook();
    return () => controller.abort();
  }, [id]);

  return (
    <main style={{ maxWidth: '800px', margin: '0 auto', padding: '24px' }}>
      <div style={{ marginBottom: '20px' }}>
        <Link to="/" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: 600 }}>
          ← Back to Catalog
        </Link>
      </div>

      {loading && <p>Loading book details...</p>}

      {error && (
        <div
          role="alert"
          style={{
            padding: '16px',
            borderRadius: '8px',
            backgroundColor: '#fef2f2',
            color: '#991b1b',
            border: '1px solid #fecaca',
          }}
        >
          {error}
        </div>
      )}

      {!loading && !error && book && (
        <article
          style={{
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            padding: '24px',
            backgroundColor: '#ffffff',
          }}
        >
          {book.coverImage && (
            <img
              src={book.coverImage}
              alt={book.title}
              style={{
                maxWidth: '240px',
                borderRadius: '8px',
                marginBottom: '16px',
                display: 'block',
              }}
            />
          )}

          <h1 style={{ margin: '0 0 8px' }}>{book.title}</h1>
          <p style={{ margin: '0 0 16px', color: '#475569', fontSize: '1.05rem' }}>
            Author: <strong>{book.author}</strong>
          </p>

          <p style={{ lineHeight: 1.6, color: '#334155', marginBottom: '20px' }}>
            {book.description || 'No description available for this book.'}
          </p>

          <dl
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '12px',
              paddingTop: '16px',
              borderTop: '1px solid #e2e8f0',
              margin: 0,
            }}
          >
            <div>
              <dt style={{ fontSize: '0.8rem', color: '#64748b' }}>Genre</dt>
              <dd style={{ margin: '4px 0 0', fontWeight: 600 }}>
                {book.genre?.name || 'Uncategorized'}
              </dd>
            </div>

            <div>
              <dt style={{ fontSize: '0.8rem', color: '#64748b' }}>ISBN</dt>
              <dd style={{ margin: '4px 0 0', fontWeight: 600 }}>{book.isbn || 'N/A'}</dd>
            </div>

            <div>
              <dt style={{ fontSize: '0.8rem', color: '#64748b' }}>Available Copies</dt>
              <dd style={{ margin: '4px 0 0', fontWeight: 600 }}>
                {book.availableCopies ?? 'N/A'} / {book.totalCopies ?? 'N/A'}
              </dd>
            </div>
          </dl>
        </article>
      )}
    </main>
  );
}