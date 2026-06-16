import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type SessionType = "online" | "offline";

export interface BookingSelection {
  psychologistId: string;
  psychologistName: string;
  psychologistTitle: string;
  psychologistAvatar: string;
  pricePerSession: number;
  sessionType: SessionType;
  day: string;
  time: string;
}

interface BookingContextValue {
  selection: BookingSelection | null;
  setSelection: (selection: BookingSelection) => void;
  clearSelection: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

const STORAGE_KEY = "ibunda.booking.v1";

function readInitial(): BookingSelection | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as BookingSelection) : null;
  } catch {
    return null;
  }
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [selection, setSelectionState] = useState<BookingSelection | null>(
    readInitial,
  );

  useEffect(() => {
    try {
      if (selection) {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
      } else {
        window.sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      /* storage unavailable */
    }
  }, [selection]);

  const setSelection = useCallback((next: BookingSelection) => {
    setSelectionState(next);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectionState(null);
  }, []);

  const value = useMemo<BookingContextValue>(
    () => ({ selection, setSelection, clearSelection }),
    [selection, setSelection, clearSelection],
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
