import { Request, Response } from 'express';
import Event, { IEvent } from '../models/Event';
import mongoose from 'mongoose';

// Extend the Request object to include the user property from authMiddleware
interface CustomRequest extends Request {
    userId?: string;
}

// @desc    Add dummy events to the database (Run once for setup)
// @route   POST /api/events/seed
// @access  Public
export const seedEvents = async (req: Request, res: Response) => {
    try {
        await Event.deleteMany({}); // Clear existing data

        const dummyEvents: Partial<IEvent>[] = [
            // Technical events
            {
                title: 'Code Clash',
                description: 'A competitive programming tournament focused on algorithms and data structures under timed rounds.',
                date: new Date(Date.now() + 86400000 * 14),
                timeline: ['09:00 - Check-in', '10:00 - Round 1', '13:00 - Lunch', '14:00 - Finals', '17:00 - Awards'],
                price: 0,
                category: 'technical',
                time: '10:00 AM - 5:00 PM'
            },
            {
                title: 'Debug Royale',
                description: 'Teams compete to find and fix bugs in deliberately broken programs as fast as possible.',
                date: new Date(Date.now() + 86400000 * 15),
                timeline: ['10:00 - Briefing', '10:30 - Debugging Starts', '13:30 - Results & Awards'],
                price: 0,
                category: 'technical',
                time: '10:00 AM - 2:00 PM'
            },
            {
                title: 'VibeCode War',
                description: 'Build a themed website within a strict time limit — creative UI, performance and responsiveness judged.',
                date: new Date(Date.now() + 86400000 * 16),
                timeline: ['09:00 - Theme Reveal', '10:00 - Build Starts', '16:00 - Demos & Judging'],
                price: 0,
                category: 'technical',
                time: '10:00 AM - 4:00 PM'
            },
            {
                title: 'GameJam',
                description: 'Teams design and build a playable game within the allotted time — mechanics, polish and fun are evaluated.',
                date: new Date(Date.now() + 86400000 * 18),
                timeline: ['09:00 - Kickoff', '10:00 - Jam Starts', '20:00 - Playtesting & Awards'],
                price: 0,
                category: 'technical',
                time: '10:00 AM - 8:00 PM'
            },
            {
                title: 'TechQuiz',
                description: 'A rapid-fire technical quiz covering CS fundamentals, recent technologies, and problem solving.',
                date: new Date(Date.now() + 86400000 * 12),
                timeline: ['14:00 - Registration', '15:00 - Quiz Rounds', '17:00 - Winners Announced'],
                price: 0,
                category: 'technical',
                time: '3:00 PM - 5:00 PM'
            },
            {
                title: 'App Sprint',
                description: 'Create a mobile app around a theme within the time limit — judged on UX, functionality and innovation.',
                date: new Date(Date.now() + 86400000 * 20),
                timeline: ['09:00 - Theme Reveal', '10:00 - Sprint Starts', '18:00 - Demos & Prizes'],
                price: 0,
                category: 'technical',
                time: '10:00 AM - 6:00 PM'
            },
            {
                title: 'Jumbled Code',
                description: 'Given shuffled code snippets, participants must reconstruct working programs quickly and correctly.',
                date: new Date(Date.now() + 86400000 * 13),
                timeline: ['11:00 - Briefing', '11:30 - Challenge', '13:30 - Scoring'],
                price: 0,
                category: 'technical',
                time: '11:00 AM - 2:00 PM'
            },
            {
                title: 'Reverse Coding',
                description: 'Understand program behavior from outputs and limited interfaces — recreate the intended functionality without documentation.',
                date: new Date(Date.now() + 86400000 * 17),
                timeline: ['10:00 - Challenge Release', '13:00 - Submission Deadline', '15:00 - Winners'],
                price: 0,
                category: 'technical',
                time: '10:00 AM - 1:00 PM'
            },

            // Non-technical events
            {
                title: 'Marketing Mavericks',
                description: 'Teams craft an imaginative marketing pitch for a humorous fictional product — creativity and presentation matter.',
                date: new Date(Date.now() + 86400000 * 11),
                timeline: ['10:00 - Brief & Team Formation', '12:00 - Pitches', '15:00 - Awards'],
                price: 0,
                category: 'non-technical',
                time: '10:00 AM - 3:00 PM'
            },
            {
                title: 'Photography Contest',
                description: 'Capture the theme across campus; submissions are displayed on day 2 and judged for creativity and composition.',
                date: new Date(Date.now() + 86400000 * 9),
                timeline: ['All Day - Shooting', 'Day 2 - Exhibition & Judging'],
                price: 0,
                category: 'non-technical',
                time: 'All Day'
            },
            {
                title: 'Film-a-thon',
                description: 'Participants shoot a short film on campus — best concept and execution wins.',
                date: new Date(Date.now() + 86400000 * 21),
                timeline: ['09:00 - Brief', 'Filming Period', 'Day 2 - Screening & Awards'],
                price: 0,
                category: 'non-technical',
                time: 'Varies'
            },
            {
                title: 'Treasure Hunt',
                description: 'Campus-wide puzzle hunt requiring teamwork, observation and cunning to uncover hidden caches.',
                date: new Date(Date.now() + 86400000 * 8),
                timeline: ['10:00 - Start', '12:30 - Midpoint Clues', '14:00 - Finish'],
                price: 0,
                category: 'non-technical',
                time: '10:00 AM - 2:00 PM'
            },
            {
                title: 'Chess & Carrom Tournament',
                description: 'Classic board game tournaments with knockout rounds; separate categories for chess and carrom.',
                date: new Date(Date.now() + 86400000 * 19),
                timeline: ['10:00 - Check-in', '11:00 - Matches Begin', '17:00 - Finals'],
                price: 0,
                category: 'non-technical',
                time: '11:00 AM - 5:00 PM'
            },
            {
                title: 'Meme Creation',
                description: 'Create context-aware memes on given prompts — humor and relevance judged by a panel.',
                date: new Date(Date.now() + 86400000 * 10),
                timeline: ['13:00 - Prompt Release', '14:00 - Creation Window', '16:00 - Voting & Awards'],
                price: 0,
                category: 'non-technical',
                time: '1:00 PM - 4:00 PM'
            },
            {
                title: 'Esports Tournament',
                description: 'Competitive brackets for popular titles (PUBG/BGMI/Free Fire/Valorant) — team format with live streaming.',
                date: new Date(Date.now() + 86400000 * 22),
                timeline: ['10:00 - Check-in', '11:00 - Matches', '20:00 - Finals'],
                price: 0,
                category: 'non-technical',
                time: '11:00 AM - 8:00 PM'
            },
            {
                title: 'Debate Roulette',
                description: 'Random topic assignments with short prep time — tests speaking skill, structure and persuasion under pressure.',
                date: new Date(Date.now() + 86400000 * 6),
                timeline: ['10:00 - Draw Topics', '11:00 - Rounds', '15:00 - Finals'],
                price: 0,
                category: 'non-technical',
                time: '10:00 AM - 3:00 PM'
            },
            {
                title: 'Standup & Open Mic',
                description: 'A relaxed stage for performers to share standup comedy, poetry and short acts.',
                date: new Date(Date.now() + 86400000 * 7),
                timeline: ['18:00 - Doors', '18:30 - Performances', '21:00 - Close'],
                price: 0,
                category: 'non-technical',
                time: '6:30 PM - 9:00 PM'
            },
            {
                title: 'Movie Quiz',
                description: 'A fun pop-culture quiz focused on movies — rounds include audio, visual and lightning questions.',
                date: new Date(Date.now() + 86400000 * 5),
                timeline: ['15:00 - Round 1', '16:30 - Final Round'],
                price: 0,
                category: 'non-technical',
                time: '3:00 PM - 5:00 PM'
            },

            // Flagship events
            {
                title: 'Hackathon',
                description: '48-hour flagship hackathon encouraging cross-discipline teams to build working prototypes and pitch to judges.',
                date: new Date(Date.now() + 86400000 * 25),
                timeline: ['Day 1 - Kickoff', 'Day 2 - Development', 'Day 3 - Demos & Awards'],
                price: 0,
                category: 'flagship',
                time: '48 hours'
            },
            {
                title: 'PC Building',
                description: 'Hands-on hardware competition testing assembly speed, wiring neatness and an understanding of components.',
                date: new Date(Date.now() + 86400000 * 30),
                timeline: ['13:00 - Setup', '14:00 - Assembly', '17:00 - Judging'],
                price: 0,
                category: 'flagship',
                time: '2:00 PM - 5:00 PM'
            },
            {
                title: 'Paper Presentation',
                description: 'Students present research or project papers to a panel of judges — judged on originality, clarity and impact.',
                date: new Date(Date.now() + 86400000 * 27),
                timeline: ['09:00 - Presentations', '13:00 - Q&A & Awards'],
                price: 0,
                category: 'flagship',
                time: '9:00 AM - 2:00 PM'
            },
            {
                title: 'Project Expo',
                description: 'Exhibition of student projects with live demos — industry mentors provide feedback and awards.',
                date: new Date(Date.now() + 86400000 * 28),
                timeline: ['10:00 - Expo Opens', '16:00 - Closing & Awards'],
                price: 0,
                category: 'flagship',
                time: '10:00 AM - 4:00 PM'
            },

            // Workshops
            {
                title: 'MERN Bootcamp',
                description: 'Hands-on workshop covering MongoDB, Express, React and Node — build and deploy a small full-stack app.',
                date: new Date(Date.now() + 86400000 * 3),
                timeline: ['09:00 - Intro', '11:00 - Frontend', '14:00 - Backend', '16:00 - Deploy'],
                price: 10000,
                category: 'workshops',
                time: '9:00 AM - 5:00 PM'
            },
            {
                title: 'AI & ML Basics',
                description: 'Introduction to machine learning concepts, model training and practical examples using Python.',
                date: new Date(Date.now() + 86400000 * 4),
                timeline: ['10:00 - Theory', '12:00 - Hands-on', '15:00 - Case Studies'],
                price: 15000,
                category: 'workshops',
                time: '10:00 AM - 4:00 PM'
            },
            {
                title: 'Cloud Essentials',
                description: 'Learn cloud fundamentals and deploy an app to a cloud provider (AWS/GCP/Azure) with best practices.',
                date: new Date(Date.now() + 86400000 * 6),
                timeline: ['09:00 - Cloud Concepts', '11:00 - Hands-on Deploy', '15:00 - Scaling'],
                price: 12000,
                category: 'workshops',
                time: '9:00 AM - 4:00 PM'
            },
            {
                title: 'Web Security Workshop',
                description: 'Hands-on web security fundamentals: common vulnerabilities, secure coding, and basic pentesting tools.',
                date: new Date(Date.now() + 86400000 * 2),
                timeline: ['10:00 - Intro', '11:30 - Labs', '15:00 - Wrap-up'],
                price: 0,
                category: 'workshops',
                time: '10:00 AM - 3:00 PM'
            },
        ];

        const events = await Event.insertMany(dummyEvents as IEvent[]);
        res.status(201).json({ message: 'Events seeded successfully', count: events.length });

    } catch (error) {
        res.status(500).json({ message: 'Error seeding events', error });
    }
};

// @desc    Get all events
// @route   GET /api/events
// @access  Public
export const getEvents = async (req: Request, res: Response) => {
    try {
        const events = await Event.find({});
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching events' });
    }
};

// @desc    Get single event details
// @route   GET /api/events/:id
// @access  Public
export const getEventById = async (req: Request, res: Response) => {
    try {
        const event = await Event.findById(req.params.id);
        if (event) {
            res.json(event);
        } else {
            res.status(404).json({ message: 'Event not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error fetching event' });
    }
};


// @desc    Register a user for an event
// @route   POST /api/events/:id/register
// @access  Private (Requires JWT)
export const registerForEvent = async (req: CustomRequest, res: Response) => {
    const eventId = req.params.id;
    const userId = req.userId; // Set by authMiddleware

    if (!userId) {
        return res.status(401).json({ message: 'Not authorized, user ID missing' });
    }

    try {
        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Check if user is already registered (compare string IDs)
        if (event.participants.some(p => p.toString() === userId)) {
            return res.status(400).json({ message: 'Already registered for this event' });
        }

        // Add user ID to participants list
        event.participants.push(new mongoose.Types.ObjectId(userId) as any);
        await event.save();

        res.json({ message: 'Successfully registered for the event', event });

    } catch (error) {
        res.status(500).json({ message: 'Error during event registration' });
    }
};