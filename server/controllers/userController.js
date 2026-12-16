import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { JWT_SECRET } from '../config/env.js';
import { fail } from '../utils/http.js';

const token = user => jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
const clean = email => String(email || '').trim().toLowerCase();

export async function register(req, res) {
  const name = String(req.body.name || '').trim();
  const email = clean(req.body.email);
  const password = String(req.body.password || '');
  if (!name || !email || password.length < 6) return fail(res, 400, 'Name, email and a 6+ character password are required');
  if (await User.findOne({ email })) return fail(res, 400, 'Email already registered');
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.json({ token: token(user) });
}

export async function login(req, res) {
  const user = await User.findOne({ email: clean(req.body.email) });
  if (!user || !(await bcrypt.compare(String(req.body.password || ''), user.password))) return fail(res, 400, 'Wrong email or password');
  res.json({ token: token(user) });
}

export async function getMe(req, res) {
  res.json(req.user);
}
