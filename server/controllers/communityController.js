import { Chat } from '../models/Chat.js';

export async function getImages(req, res) {
  res.json(await Chat.aggregate([
    { $unwind: '$messages' },
    { $match: { 'messages.isPublished': true } },
    { $sort: { 'messages.timestamp': -1 } },
    { $limit: 30 },
    { $project: { _id: '$messages._id', url: '$messages.content', userName: 1 } },
  ]));
}
