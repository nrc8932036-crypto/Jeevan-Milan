import jwt from "jsonwebtoken";

const SECRET = process.env["SESSION_SECRET"] ?? "jeevan-milan-secret-key";
const EXPIRES_IN = "7d";

export function signToken(payload: { userId: string; isAdmin?: boolean }): string {
  return jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN });
}

export function verifyToken(token: string): { userId: string; isAdmin?: boolean } | null {
  try {
    return jwt.verify(token, SECRET) as { userId: string; isAdmin?: boolean };
  } catch {
    return null;
  }
}
