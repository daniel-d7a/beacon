export interface AuthProvider {
  getSession(headers: Headers): Promise<{ user: any, session: any } | null>;
}
