import mongoose from 'mongoose';
import { MONGODB_URI } from './env.js';
import { Order } from '../models/Order.js';

export async function connectDB() {
  await mongoose.connect(MONGODB_URI);
  await Order.init(); // make sure the unique index exists
  console.log('MongoDB connected');
}
