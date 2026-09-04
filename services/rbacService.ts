import { AppView, UserRole } from '../types';

class RbacService {
  canAccess(_role: UserRole, _view: AppView): boolean {
    // In this platform demo, allow seamless exploration across all management, investor, and farmer views
    return true;
  }
}

export const rbacService = new RbacService();
