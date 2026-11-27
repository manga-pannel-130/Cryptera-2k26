import { Request, Response } from 'express';
import Contact, { IContact } from '../models/Contact';

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
export const submitContact = async (req: Request, res: Response) => {
    const { name, email, message } = req.body;

    try {
        // Validate input
        if (!name || !email || !message) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        // Create contact entry
        const contact: IContact = await Contact.create({
            name,
            email,
            message,
        });

        res.status(201).json({
            message: 'Message sent successfully',
            contact,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting contact form', error });
    }
};

// @desc    Get all contact submissions (admin use)
// @route   GET /api/contact
// @access  Public (should be protected in production)
export const getContacts = async (req: Request, res: Response) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json({ count: contacts.length, contacts });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching contacts', error });
    }
};
