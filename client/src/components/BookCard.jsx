import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  const genreName = book.genre?.name || 'Uncategorized';

  return (
    <article
      style={{
        border: '1px solid #e2e8f0',
        borderRadius: '10px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#ffffff',
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
      }}
    >
      <div>
        {book.coverImage && (
          <img
            src={book.coverImage}
            alt={book.title}
            style={{
              width: '100%',
              height: '180px',
              objectFit: 'cover',
              borderRadius: '6px',
              marginBottom: '12px',
            }}
          />
        )}

        <span
          style={{
            display: 'inline-block',
            fontSize: '0.75rem',
            fontWeight: 600,
            padding: '3px 8px',
            borderRadius: '999px',
            backgroundColor: '#eff6ff',
            color: '#1d4ed8',
            marginBottom: '8px',
          }}
        >
          {genreName}
        </span>

        <h3 style={{ margin: '4px 0', fontSize: '1.1rem' }}>{book.title}</h3>
        <p style={{ margin: '0 0 8px', color: '#475569', fontSize: '0.9rem' }}>
          by {book.author}
        </p>

        {book.description && (
          <p
            style={{
              margin: '0 0 12px',
              color: '#64748b',
              fontSize: '0.85rem',
              lineHeight: 1.45,
            }}
          >
            {book.description.length > 100
              ? `${book.description.slice(0, 100)}...`
              : book.description}
          </p>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '10px',
          borderTop: '1px solid #f1f5f9',
          fontSize: '0.85rem',
        }}
      >
        <span style={{ color: book.availableCopies > 0 ? '#15803d' : '#b91c1c' }}>
          {book.availableCopies ?? book.totalCopies ?? 0} available
        </span>

        <Link
          to={`/books/${book.id}`}
          style={{
            fontWeight: 600,
            color: '#2563eb',
            textDecoration: 'none',
          }}
        >
          View Details →
        </Link>
      </div>
    </article>
  );
}