import { auth } from '../../lib/auth';
import { AuthProvider } from '../../shared/auth.provider';

export class BetterAuthProvider implements AuthProvider {
  async getSession(headers: Headers) {
    return await auth.api.getSession({ headers });
  }
}

export const authProvider = new BetterAuthProvider();
