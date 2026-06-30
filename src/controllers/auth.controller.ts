import { Request, Response } from 'express';
import { loginUser, registerUser } from '../services/auth.service.js';

export async function handleRegister(req: Request, res: Response) {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required' });
    return;
  }

  try {
    const user = await registerUser({ email, password });
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: 'Could not register user' });
  }
}

export async function handleLogin(req: Request, res: Response) {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required' });
    return;
  }

  try {
    const result = await loginUser({ email, password });
    res.json(result);
  } catch (error) {
    res.status(401).json({ error: 'Invalid credentials' });
  }
}
