import { Request, Response } from 'express';
import User from '../models/User';
import Event from '../models/Event';

// Extend request to include userId set by authMiddleware
interface CustomRequest extends Request {
  userId?: string;
}

// @desc    Get current user's profile and registrations
// @route   GET /api/users/me
// @access  Private
export const getMe = async (req: CustomRequest, res: Response) => {
  const userId = req.userId;
  if (!userId) return res.status(401).json({ message: 'Not authorized' });

  try {
    const user = await User.findById(userId).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Find events where this user is a participant
    const registrations = await Event.find({ participants: userId }).select('title date time price category');

    res.json({ user, registrations });
  } catch (error) {
    console.error('getMe error', error);
    res.status(500).json({ message: 'Server error' });
  }
};
