import { Router } from 'express';
import { getEvents, registerForEvent, seedEvents, getEventById } from '../controllers/eventController';
import protect from '../middlewares/authMiddleware';

const router = Router();
// ... (rest of your file)

// Public routes
router.get('/', getEvents);
router.get('/:id', getEventById);
// Seeding clears the event collection, so keep the helper available only in development.
if (process.env.NODE_ENV !== 'production') {
    router.post('/seed', seedEvents);
}

// Protected routes
router.post('/:id/register', protect, registerForEvent);

export default router;
