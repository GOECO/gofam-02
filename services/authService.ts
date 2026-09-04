import { User, UserRole } from '../types';

const STORAGE_KEY = 'gofam_user_session';

export const defaultUser: User = {
  id: 'u1',
  name: 'Dr. Minh Nguyen',
  email: 'minh.nguyen@gofam.ai',
  role: 'FARM_MANAGER',
  activeFarmId: 'f1',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  phone: '+84 912 345 678',
  balance: 14500000,
  walletAddress: '0x892a7f34be...eF49'
};

class AuthService {
  getCurrentUser(): User | null {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // fallback
    }
    return defaultUser;
  }

  saveSession(user: User): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch (e) {
      console.error('Failed to save session', e);
    }
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
  }

  async login(email: string, role: UserRole = 'FARM_MANAGER'): Promise<User> {
    const user: User = {
      ...defaultUser,
      email: email || defaultUser.email,
      role
    };
    this.saveSession(user);
    return user;
  }
}

export const authService = new AuthService();
