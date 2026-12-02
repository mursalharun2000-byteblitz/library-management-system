import { useEffect, useState } from 'react';
import BookCard from './BookCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function SkeletonCard() {
  return (
    <div
      style={{
        border: '1px solid #e2e8f0',
        borderRadius: '10px',
        padding: '16px',
        height: '220px',
        backgroundColor: '#f8fafc',
      }}
    >
      <div
        style={{
          width: '35%',
          height: '14px',
          backgroundColor: '#e2e8f0',
          borderRadius: '4px',
          marginBottom: '12px',
        }}
      />
      <div
        style={{
          width: '80%',
          height: '20px',
          backgroundColor: '#e2e8f0',
          borderRadius: '4px',
          marginBottom: '8px',
        }}
      />
      <div
        style={{
          width: '50%',
          height: '16px',
          backgroundColor: '#e2e8f0',
          borderRadius: '4px',
          marginBottom: '16px',
        }}
      />
      <div
        style={{
          width: '100%',
          height: '60px',
          backgroundColor: '#e2e8f0',
          borderRadius: '6px',
        }}
      />
    </div>
  );
}

export default function BookGrid({ genreId = '', search = '', sortBy = '' }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadBooks() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();
        if (genreId) params.set('genreId', genreId);
        if (search) params.set('search', search);

        const queryString = params.toString();
        const url = `${API_URL}/books${queryString ? `?${queryString}` : ''}`;

        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Failed to fetch books (${response.status})`);
        }

        const payload = await response.json();
        const list = Array.isArray(payload) ? payload : payload.data || [];

        if (sortBy === 'title') {
          list.sort((a, b) => a.title.localeCompare(b.title));
        } else if (sortBy === 'author') {
          list.sort((a, b) => a.author.localeCompare(b.author));
        }

        setBooks(list);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong while loading books.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadBooks();

    return () => controller.abort();
  }, [genreId, search, sortBy]);

  if (loading) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading books"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '16px',
        }}
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <SkeletonCard key={idx} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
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
        <strong>Error:</strong> {error}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div
        style={{
          padding: '32px',
          textAlign: 'center',
          borderRadius: '10px',
          border: '1px dashed #cbd5e1',
          color: '#64748b',
        }}
      >
        No books matched your current filter or search criteria.
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: '16px',
      }}
    >
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}