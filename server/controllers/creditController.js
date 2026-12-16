import Stripe from 'stripe';
import { User } from '../models/User.js';
import { Order } from '../models/Order.js';
import { PLANS } from '../config/plans.js';
import { CLIENT_URL, STRIPE_SECRET_KEY } from '../config/env.js';
import { fail } from '../utils/http.js';

const stripe = STRIPE_SECRET_KEY ? new Stripe(STRIPE_SECRET_KEY) : null;

export async function getPlans(req, res) {
  res.json(PLANS);
}

export async function checkout(req, res) {
  const plan = Object.hasOwn(PLANS, req.body.plan) ? PLANS[req.body.plan] : null;
  if (!plan) return fail(res, 400, 'Unknown plan');
  if (!stripe) return fail(res, 400, 'Payments are not set up: add STRIPE_SECRET_KEY');
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ quantity: 1, price_data: { currency: 'usd', unit_amount: plan.price * 100, product_data: { name: `${plan.credits} credits` } } }],
    metadata: { userId: String(req.user._id), credits: String(plan.credits) },
    success_url: `${CLIENT_URL}/?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: CLIENT_URL,
  });
  res.json({ url: session.url });
}

// Credits are added only after Stripe confirms payment, once per session
export async function confirmPayment(req, res) {
  if (!stripe) return fail(res, 400, 'Payments are not set up');
  const s = await stripe.checkout.sessions.retrieve(String(req.body.sessionId));
  if (s.payment_status !== 'paid' || s.metadata.userId !== String(req.user._id)) return fail(res, 400, 'Payment not confirmed');
  const credits = Number(s.metadata.credits);
  try {
    await Order.create({ sessionId: s.id, userId: req.user._id, credits });
  } catch (e) {
    if (e.code === 11000) return res.json({ ok: true });
    throw e;
  }
  await User.updateOne({ _id: req.user._id }, { $inc: { credits } });
  res.json({ ok: true });
}
