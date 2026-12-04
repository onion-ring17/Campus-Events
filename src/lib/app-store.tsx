import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { SEED_EVENTS, type CollegeEvent } from "@/lib/data";

export interface User {
  name: string;
  mobile: string;
  age: number;
  college: string;
  password: string;
}

type Theme = "light" | "dark";

interface AppState {
  theme: Theme;
  toggleTheme: () => void;
  college: string;
  setCollege: (c: string) => void;
  user: User | null;
  signup: (u: User) => { ok: boolean; message?: string };
  login: (mobile: string, password: string) => { ok: boolean; message?: string };
  logout: () => void;
  events: CollegeEvent[];
  addEvent: (e: CollegeEvent) => void;
  saved: string[];
  toggleSave: (id: string) => void;
  isSaved: (id: string) => boolean;
  hydrated: boolean;
}

const Ctx = createContext<AppState | null>(null);

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const [college, setCollegeState] = useState<string>("All colleges");
  const [user, setUser] = useState<User | null>(null);
  const [accounts, setAccounts] = useState<User[]>([]);
  const [custom, setCustom] = useState<CollegeEvent[]>([]);
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    setTheme(read<Theme>("ce.theme", "light"));
    setCollegeState(read<string>("ce.college", "All colleges"));
    setUser(read<User | null>("ce.user", null));
    setAccounts(read<User[]>("ce.accounts", []));
    setCustom(read<CollegeEvent[]>("ce.events", []));
    setSaved(read<string[]>("ce.saved", []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("ce.theme", JSON.stringify(theme));
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme, hydrated]);

  const persist = (key: string, value: unknown) =>
    localStorage.setItem(key, JSON.stringify(value));

  const setCollege = useCallback((c: string) => {
    setCollegeState(c);
    persist("ce.college", c);
  }, []);

  const signup = useCallback(
    (u: User) => {
      if (accounts.some((a) => a.mobile === u.mobile)) {
        return { ok: false, message: "An account with this mobile already exists." };
      }
      const next = [...accounts, u];
      setAccounts(next);
      persist("ce.accounts", next);
      setUser(u);
      persist("ce.user", u);
      setCollege(u.college);
      return { ok: true };
    },
    [accounts, setCollege],
  );

  const login = useCallback(
    (mobile: string, password: string) => {
      const found = accounts.find(
        (a) => a.mobile === mobile && a.password === password,
      );
      if (!found) return { ok: false, message: "Mobile number or password is incorrect." };
      setUser(found);
      persist("ce.user", found);
      setCollege(found.college);
      return { ok: true };
    },
    [accounts, setCollege],
  );

  const logout = useCallback(() => {
    setUser(null);
    persist("ce.user", null);
  }, []);

  const addEvent = useCallback((e: CollegeEvent) => {
    setCustom((prev) => {
      const next = [e, ...prev];
      persist("ce.events", next);
      return next;
    });
  }, []);

  const toggleSave = useCallback((id: string) => {
    setSaved((prev) => {
      const next = prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id];
      persist("ce.saved", next);
      return next;
    });
  }, []);

  const events = useMemo(() => [...custom, ...SEED_EVENTS], [custom]);

  const value: AppState = {
    theme,
    toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    college,
    setCollege,
    user,
    signup,
    login,
    logout,
    events,
    addEvent,
    saved,
    toggleSave,
    isSaved: (id) => saved.includes(id),
    hydrated,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
