import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function Navbar() {
  const { count } = useReadingList();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  }

  return (
    <nav
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '16px',
        padding: '14px 24px',
        borderBottom: '1px solid #e2e8f0',
        backgroundColor: '#ffffff',
        marginBottom: '16px',
      }}
    >
      <div style={{ display: 'flex', gap: '18px', alignItems: 'center' }}>
        <Link to="/" style={{ fontWeight: 700, textDecoration: 'none', color: '#0f172a' }}>
          Library
        </Link>
        <Link to="/bookings" style={{ textDecoration: 'none', color: '#334155' }}>
          Space Booking
        </Link>
      </div>

      <div style={{ display: 'flex', gap: '14px', alignItems: 'center', fontSize: '0.92rem' }}>
        <span
          data-testid="reading-list-count"
          style={{
            padding: '4px 10px',
            borderRadius: '999px',
            backgroundColor: '#eff6ff',
            color: '#1d4ed8',
            fontWeight: 600,
          }}
        >
          Reading List: {count}
        </span>

        {token ? (
          <button
            type="button"
            onClick={handleLogout}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#f8fafc',
              cursor: 'pointer',
            }}
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" style={{ textDecoration: 'none', color: '#2563eb', fontWeight: 600 }}>
              Login
            </Link>
            <Link
              to="/register"
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                textDecoration: 'none',
                fontWeight: 600,
              }}
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}