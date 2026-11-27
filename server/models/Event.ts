import mongoose, { Schema, Document } from 'mongoose';

export interface IEvent extends Document {
    title: string;
    description: string;
    date: Date;
    timeline: string[];
    participants: mongoose.Types.ObjectId[];
    price: number; // Added price for payment demo
    category?: string;
    time?: string;
}

const EventSchema: Schema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    timeline: [String],
    participants: [{ type: Schema.Types.ObjectId, ref: 'User' }], // References User model
    price: { type: Number, required: true, default: 0 }, // Price in the smallest currency unit (e.g., paise for INR)
    category: { type: String, required: false, default: 'general' },
    time: { type: String, required: false },
});

export default mongoose.model<IEvent>('Event', EventSchema);