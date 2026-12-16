import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  role: String,
  content: String,
  isImage: { type: Boolean, default: false },
  isPublished: { type: Boolean, default: false },
  timestamp: { type: Date, default: Date.now },
});

const chatSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
  userName: String,
  name: { type: String, default: 'New Chat' },
  messages: [messageSchema],
}, { timestamps: true });

export const Chat = mongoose.model('Chat', chatSchema);
