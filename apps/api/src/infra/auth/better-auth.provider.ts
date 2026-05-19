import { auth } from '../../config/auth';
import { AuthProvider } from '../../shared/auth.provider';

export class BetterAuthProvider implements AuthProvider {
  async getSession(headers: Headers) {
    const session = await auth.api.getSession({ headers });
    if (!session) return null;
    return {
      user: session.user,
      session: session.session,
    };
  }
}

export const authProvider = new BetterAuthProvider();
