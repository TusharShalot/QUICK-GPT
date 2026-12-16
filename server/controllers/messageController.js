import { Chat } from '../models/Chat.js';
import { User } from '../models/User.js';
import { COST } from '../config/plans.js';
import { textReply, imageReply } from '../services/ai.js';
import { fail } from '../utils/http.js';

export async function sendMessage(req, res) {
  const prompt = String(req.body.prompt || '').trim();
  const mode = req.body.mode === 'image' ? 'image' : 'text';
  if (!prompt) return fail(res, 400, 'Type a prompt first');
  const chat = await Chat.findOne({ _id: req.params.id, userId: req.user._id });
  if (!chat) return fail(res, 404, 'Chat not found');

  // Reserve credits atomically, refund if the AI call fails
  const cost = COST[mode];
  const paid = await User.updateOne({ _id: req.user._id, credits: { $gte: cost } }, { $inc: { credits: -cost } });
  if (!paid.modifiedCount) return fail(res, 402, 'Not enough credits');
  try {
    const question = { role: 'user', content: prompt };
    const content = mode === 'image' ? await imageReply(prompt) : await textReply([...chat.messages, question]);
    const answer = {
      role: 'assistant', content, isImage: mode === 'image',
      isPublished: mode === 'image' && req.body.publish === true,
    };
    if (!chat.messages.length) chat.name = prompt.slice(0, 40);
    chat.messages.push(question, answer);
    await chat.save();
    res.json(chat);
  } catch (e) {
    await User.updateOne({ _id: req.user._id }, { $inc: { credits: cost } });
    throw e;
  }
}
