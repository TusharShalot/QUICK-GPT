export const { MONGODB_URI, JWT_SECRET, CLIENT_URL, STRIPE_SECRET_KEY, PORT = 3000 } = process.env;
if (!MONGODB_URI || !JWT_SECRET) throw new Error('Set MONGODB_URI and JWT_SECRET in .env');
