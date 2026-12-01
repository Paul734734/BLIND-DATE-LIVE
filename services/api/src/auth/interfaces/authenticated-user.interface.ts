import { AccountStatus, UserRole } from '@prisma/client';

export interface AuthenticatedUser {
  id: string;
  role: UserRole;
  status: AccountStatus;
  sessionId: string;
  phone: string;
  firstName: string | null;
}
