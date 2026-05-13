import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Member, GameRecord } from '@/types/auth';

interface AuthContextType {
  currentUser: Member | null;
  login: (username: string, password: string) => { success: boolean; error?: string };
  register: (username: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  saveScore: (score: number, result: 'win' | 'loss') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MEMBERS_KEY = 'treasureGame_members';
const SESSION_KEY = 'treasureGame_session';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<Member | null>(null);

  // Load session from localStorage on mount
  useEffect(() => {
    const sessionUsername = localStorage.getItem(SESSION_KEY);
    if (sessionUsername) {
      const members = JSON.parse(localStorage.getItem(MEMBERS_KEY) || '[]') as Member[];
      const user = members.find(m => m.username === sessionUsername);
      if (user) {
        setCurrentUser(user);
      }
    }
  }, []);

  const getMembers = (): Member[] => {
    return JSON.parse(localStorage.getItem(MEMBERS_KEY) || '[]');
  };

  const saveMembers = (members: Member[]) => {
    localStorage.setItem(MEMBERS_KEY, JSON.stringify(members));
  };

  const login = (username: string, password: string): { success: boolean; error?: string } => {
    const members = getMembers();
    const user = members.find(m => m.username === username);

    if (!user) {
      return { success: false, error: 'Username not found' };
    }

    if (user.password !== password) {
      return { success: false, error: 'Incorrect password' };
    }

    localStorage.setItem(SESSION_KEY, username);
    setCurrentUser(user);
    return { success: true };
  };

  const register = (username: string, password: string): { success: boolean; error?: string } => {
    const members = getMembers();

    if (members.some(m => m.username === username)) {
      return { success: false, error: 'Username already taken' };
    }

    const newUser: Member = {
      username,
      password,
      scores: [],
    };

    members.push(newUser);
    saveMembers(members);
    localStorage.setItem(SESSION_KEY, username);
    setCurrentUser(newUser);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setCurrentUser(null);
  };

  const saveScore = (score: number, result: 'win' | 'loss') => {
    if (!currentUser) return;

    const members = getMembers();
    const userIndex = members.findIndex(m => m.username === currentUser.username);

    if (userIndex !== -1) {
      const gameRecord: GameRecord = {
        score,
        result,
        date: new Date().toISOString(),
      };

      members[userIndex].scores.push(gameRecord);
      saveMembers(members);
      setCurrentUser({ ...members[userIndex] });
    }
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, saveScore }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
