import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET as string;

export interface AuthRequest extends Request {
  user?: { userid: string; role: string };
}

export function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer')) {
    res.status(401).json({ error: 'no token provided' });
    return;
  }

  const token = authHeader.split('')[1];

  try {
    const payload = jwt.verify(token, JWT_SECRET) as {
      userid: string;
      role: string;
    };
    req.user = payload;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid pr expired token' });
  }
}
