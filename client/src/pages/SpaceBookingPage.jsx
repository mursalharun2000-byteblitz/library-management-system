import { useState } from 'react';
import { useReadingList } from '../context/ReadingListContext';

const SPACES = [
  { value: 'study-room-a', label: 'Quiet Study Room A (1–4 people)' },
  { value: 'study-room-b', label: 'Group Study Room B (5–8 people)' },
  { value: 'reading-pod-1', label: 'Focus Reading Pod 1' },
  { value: 'conference-hall', label: 'Seminar & Research Room' },
];

export default function SpaceBookingPage() {
  const { items, removeBook, clearList } = useReadingList();

  const [space, setSpace] = useState(SPACES[0].value);
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setConfirmation('');

    if (!space || !date || !startTime || !endTime) {
      setError('Please select a space, date, start time, and end time.');
      return;
    }

    if (endTime <= startTime) {
      setError('End time must be after start time.');
      return;
    }

    const selectedLabel = SPACES.find((s) => s.value === space)?.label || space;
    setConfirmation(
      `Booking requested for ${selectedLabel} on ${date} from ${startTime} to ${endTime}.`
    );
  }

  return (
    <main style={{ maxWidth: '720px', margin: '24px auto', padding: '24px' }}>
      <h1 style={{ marginBottom: '8px' }}>Book a Library Space</h1>
      <p style={{ color: '#64748b', marginBottom: '20px' }}>
        Reserve a study space and review books on your reading list.
      </p>

      {error && (
        <div
          role="alert"
          style={{
            padding: '12px',
            marginBottom: '16px',
            borderRadius: '8px',
            backgroundColor: '#fef2f2',
            color: '#991b1b',
            border: '1px solid #fecaca',
          }}
        >
          {error}
        </div>
      )}

      {confirmation && (
        <div
          role="status"
          style={{
            padding: '12px',
            marginBottom: '16px',
            borderRadius: '8px',
            backgroundColor: '#f0fdf4',
            color: '#166534',
            border: '1px solid #bbf7d0',
          }}
        >
          {confirmation}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'grid',
          gap: '14px',
          padding: '20px',
          border: '1px solid #e2e8f0',
          borderRadius: '10px',
          backgroundColor: '#ffffff',
          marginBottom: '28px',
        }}
      >
        <div>
          <label htmlFor="space-select" style={{ display: 'block', marginBottom: '4px' }}>
            Space
          </label>
          <select
            id="space-select"
            name="space"
            value={space}
            onChange={(e) => setSpace(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          >
            {SPACES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="booking-date" style={{ display: 'block', marginBottom: '4px' }}>
            Date
          </label>
          <input
            id="booking-date"
            name="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div>
            <label htmlFor="start-time" style={{ display: 'block', marginBottom: '4px' }}>
              Start Time
            </label>
            <input
              id="start-time"
              name="startTime"
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
          </div>

          <div>
            <label htmlFor="end-time" style={{ display: 'block', marginBottom: '4px' }}>
              End Time
            </label>
            <input
              id="end-time"
              name="endTime"
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
          </div>
        </div>

        <button
          type="submit"
          style={{
            padding: '10px 16px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: '#2563eb',
            color: '#ffffff',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Submit Booking Request
        </button>
      </form>

      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Reading List ({items.length})</h2>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearList}
              style={{
                padding: '6px 10px',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                cursor: 'pointer',
                fontSize: '0.85rem',
              }}
            >
              Clear List
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <p style={{ color: '#64748b', marginTop: '10px' }}>Your reading list is currently empty.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, marginTop: '12px', display: 'grid', gap: '8px' }}>
            {items.map((book) => (
              <li
                key={book.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 14px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
              >
                <span>
                  <strong>{book.title}</strong> — {book.author}
                </span>
                <button
                  type="button"
                  onClick={() => removeBook(book.id)}
                  style={{
                    padding: '4px 8px',
                    borderRadius: '6px',
                    border: '1px solid #fecaca',
                    backgroundColor: '#fef2f2',
                    color: '#991b1b',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                  }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}