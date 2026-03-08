import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type User = { id: string; email: string; name: string; avatarUri?: string };

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signUp: (email: string, password: string, name: string) => Promise<{ ok: boolean; error?: string }>;
  signOut: () => Promise<void>;
  updateAvatar: (uri: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);
const USER_KEY = "@kiber_qalqon_user";
const USERS_KEY = "@kiber_qalqon_users";
const AVATARS_KEY = "@kiber_qalqon_avatars";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(USER_KEY);
        const avatarsRaw = await AsyncStorage.getItem(AVATARS_KEY);
        const avatars: Record<string, string> = avatarsRaw ? JSON.parse(avatarsRaw) : {};
        if (raw) {
          const u = JSON.parse(raw);
          if (avatars[u.id]) u.avatarUri = avatars[u.id];
          setUser(u);
        }
      } catch {}
      setIsLoading(false);
    })();
  }, []);

  const signIn = async (
    email: string,
    password: string
  ): Promise<{ ok: boolean; error?: string }> => {
    const raw = await AsyncStorage.getItem(USERS_KEY);
    const users: Array<{ email: string; password: string; name: string; id: string }> = raw
      ? JSON.parse(raw)
      : [];
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found)
      return { ok: false, error: "Email yoki parol noto'g'ri" };
    const avatarsRaw = await AsyncStorage.getItem(AVATARS_KEY);
    const avatars: Record<string, string> = avatarsRaw ? JSON.parse(avatarsRaw) : {};
    const u: User = {
      id: found.id,
      email: found.email,
      name: found.name,
      avatarUri: avatars[found.id],
    };
    setUser(u);
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(u));
    return { ok: true };
  };

  const signUp = async (
    email: string,
    password: string,
    name: string
  ): Promise<{ ok: boolean; error?: string }> => {
    const raw = await AsyncStorage.getItem(USERS_KEY);
    const users: Array<{ email: string; password: string; name: string; id: string }> = raw
      ? JSON.parse(raw)
      : [];
    if (users.some((u) => u.email === email))
      return { ok: false, error: "Bu email allaqachon ro'yxatdan o'tgan" };
    const id = Date.now().toString();
    users.push({ id, email, password, name });
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    const u: User = { id, email, name };
    setUser(u);
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(u));
    return { ok: true };
  };

  const signOut = async () => {
    setUser(null);
    await AsyncStorage.removeItem(USER_KEY);
  };

  const updateAvatar = async (uri: string) => {
    if (!user) return;
    const u = { ...user, avatarUri: uri };
    setUser(u);
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(u));
    const avatarsRaw = await AsyncStorage.getItem(AVATARS_KEY);
    const avatars: Record<string, string> = avatarsRaw ? JSON.parse(avatarsRaw) : {};
    avatars[user.id] = uri;
    await AsyncStorage.setItem(AVATARS_KEY, JSON.stringify(avatars));
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut, updateAvatar }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
}
