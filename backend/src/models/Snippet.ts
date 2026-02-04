/**
 * Snippet Model
 * Defines the Snippet schema for storing user code snippets
 */

import mongoose, { Document, Schema } from 'mongoose';
import { Language } from '../types';

// Interface for Snippet document
export interface ISnippetDocument extends Document {
    userId: mongoose.Types.ObjectId;
    title: string;
    code: string;
    language: Language;
    input?: string;
    isPublic: boolean;
    createdAt: Date;
    updatedAt: Date;
}

// Valid languages array for validation
const validLanguages: Language[] = ['c', 'cpp', 'java', 'python', 'javascript'];

// Snippet Schema definition
const snippetSchema = new Schema<ISnippetDocument>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User ID is required'],
            index: true,
        },
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            minlength: [1, 'Title must be at least 1 character long'],
            maxlength: [100, 'Title cannot exceed 100 characters'],
        },
        code: {
            type: String,
            required: [true, 'Code is required'],
            maxlength: [50000, 'Code cannot exceed 50000 characters'],
        },
        language: {
            type: String,
            required: [true, 'Language is required'],
            enum: {
                values: validLanguages,
                message: 'Language must be one of: c, cpp, java, python, javascript',
            },
        },
        input: {
            type: String,
            default: '',
            maxlength: [10000, 'Input cannot exceed 10000 characters'],
        },
        isPublic: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true, // Automatically add createdAt and updatedAt
    }
);

// Create compound index for efficient user queries
snippetSchema.index({ userId: 1, createdAt: -1 });

// Create and export the Snippet model
const Snippet = mongoose.model<ISnippetDocument>('Snippet', snippetSchema);

export default Snippet;
