import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  sessionId: { type: String, unique: true },
  userId: mongoose.Schema.Types.ObjectId,
  credits: Number,
});

export const Order = mongoose.model('Order', orderSchema);
