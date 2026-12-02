import { useEffect, useState } from 'react';

export default function SearchBar({ onSearch, delay = 400, placeholder = 'Search by title or author...' }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value.trim());
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay, onSearch]);

  return (
    <div style={{ flex: '1 1 260px' }}>
      <label htmlFor="book-search" style={{ display: 'none' }}>
        Search books
      </label>
      <input
        id="book-search"
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '10px 14px',
          borderRadius: '8px',
          border: '1px solid #cbd5e1',
          fontSize: '0.95rem',
        }}
      />
    </div>
  );
}