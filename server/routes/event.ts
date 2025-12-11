import { Router } from 'express';
import { getEvents, registerForEvent, seedEvents, getEventById } from '../controllers/eventController';
import protect from '../middlewares/authMiddleware';

const router = Router();
// ... (rest of your file)

// Public routes
router.get('/', getEvents);
router.get('/:id', getEventById);
router.post('/seed', seedEvents); // Run this once to populate the database

// Protected routes
router.post('/:id/register', protect, registerForEvent);

export default router;