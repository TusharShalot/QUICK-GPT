import { Chat } from '../models/Chat.js';

export async function getChats(req, res) {
  res.json(await Chat.find({ userId: req.user._id }).sort({ updatedAt: -1 }));
}

export async function createChat(req, res) {
  res.json(await Chat.create({ userId: req.user._id, userName: req.user.name }));
}

export async function deleteChat(req, res) {
  await Chat.deleteOne({ _id: req.params.id, userId: req.user._id });
  res.json({ ok: true });
}
