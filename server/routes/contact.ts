import { Router } from 'express';
import { submitContact, getContacts } from '../controllers/contactController';

const router = Router();

router.post('/', submitContact);
router.get('/', getContacts);

export default router;
