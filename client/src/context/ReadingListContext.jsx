import { createContext, useCallback, useContext, useEffect, useReducer } from 'react';

const STORAGE_KEY = 'library_reading_list';

function loadInitialItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      const book = action.payload;
      if (!book || book.id === undefined) return state;
      const exists = state.some((item) => item.id === book.id);
      if (exists) return state;
      return [...state, book];
    }
    case 'REMOVE_BOOK': {
      const bookId = action.payload;
      return state.filter((item) => item.id !== bookId);
    }
    case 'CLEAR_LIST': {
      return [];
    }
    case 'MERGE_LIST': {
      const incoming = Array.isArray(action.payload) ? action.payload : [];
      const merged = [...state];
      for (const item of incoming) {
        if (item && item.id !== undefined && !merged.some((b) => b.id === item.id)) {
          merged.push(item);
        }
      }
      return merged;
    }
    default:
      return state;
  }
}

const ReadingListContext = createContext(null);

export function ReadingListProvider({ children }) {
  const [items, dispatch] = useReducer(readingListReducer, undefined, loadInitialItems);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [items]);

  const addBook = useCallback((book) => {
    dispatch({ type: 'ADD_BOOK', payload: book });
  }, []);

  const removeBook = useCallback((id) => {
    dispatch({ type: 'REMOVE_BOOK', payload: id });
  }, []);

  const clearList = useCallback(() => {
    dispatch({ type: 'CLEAR_LIST' });
  }, []);

  const mergeGuestList = useCallback((guestBooks) => {
    dispatch({ type: 'MERGE_LIST', payload: guestBooks });
  }, []);

  return (
    <ReadingListContext.Provider
      value={{
        items,
        count: items.length,
        dispatch,
        addBook,
        removeBook,
        clearList,
        mergeGuestList,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const ctx = useContext(ReadingListContext);
  if (!ctx) {
    throw new Error('useReadingList must be used within a ReadingListProvider');
  }
  return ctx;
}