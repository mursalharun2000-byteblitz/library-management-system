import { useCallback, useEffect, useState } from 'react';
import BookGrid from '../components/BookGrid';
import SearchBar from '../components/SearchBar';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function HomePage() {
  const [genres, setGenres] = useState([]);
  const [genreId, setGenreId] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    async function loadGenres() {
      try {
        const res = await fetch(`${API_URL}/genres`);
        if (res.ok) {
          const data = await res.json();
          setGenres(Array.isArray(data) ? data : data.data || []);
        }
      } catch {
        // Genre dropdown still works with "All Genres" even if /genres is unreachable
      }
    }
    loadGenres();
  }, []);

  const handleSearch = useCallback((term) => {
    setSearch(term);
  }, []);

  return (
    <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '24px' }}>
      <header style={{ marginBottom: '24px' }}>
        <h1 style={{ margin: '0 0 6px' }}>Library Catalog</h1>
        <p style={{ margin: 0, color: '#64748b' }}>
          Browse books by genre, search by title or author, or sort results.
        </p>
      </header>

      <section
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '24px',
          alignItems: 'center',
        }}
      >
        <SearchBar onSearch={handleSearch} />

        <select
          aria-label="Filter by genre"
          value={genreId}
          onChange={(e) => setGenreId(e.target.value)}
          style={{
            padding: '10px 14px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            fontSize: '0.95rem',
            backgroundColor: '#ffffff',
          }}
        >
          <option value="">All Genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort books"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            padding: '10px 14px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            fontSize: '0.95rem',
            backgroundColor: '#ffffff',
          }}
        >
          <option value="">Sort: Default</option>
          <option value="title">Title (A–Z)</option>
          <option value="author">Author (A–Z)</option>
        </select>
      </section>

      <BookGrid genreId={genreId} search={search} sortBy={sortBy} />
    </main>
  );
}