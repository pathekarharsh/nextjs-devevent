import mongoose, { Schema, Document, Model } from "mongoose";
import type { CallbackWithoutResult } from "mongoose";

// Event interface for strong typing
export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, required: true, trim: true },
    overview: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    venue: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    time: { type: String, required: true, trim: true },
    mode: { type: String, required: true, trim: true },
    audience: { type: String, required: true, trim: true },
    agenda: { type: [String], required: true },
    organizer: { type: String, required: true, trim: true },
    tags: { type: [String], required: true },
  },
  { timestamps: true }
);

// Pre-save hook for slug generation, date normalization, and validation
EventSchema.pre("save", function (next) {
  // Generate slug only if title changed
  if (this.isModified("title")) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }
  // Normalize date to ISO format
  if (this.isModified("date")) {
    const parsedDate = new Date(this.date);
    if (isNaN(parsedDate.getTime())) {
  return (next as Function)(new Error("Invalid date format. Use a valid date string."));
    }
    this.date = parsedDate.toISOString().split("T")[0]; // YYYY-MM-DD
  }
  // Normalize time to HH:mm format
  if (this.isModified("time")) {
    const timeMatch = this.time.match(/^([01]?\d|2[0-3]):[0-5]\d$/);
    if (!timeMatch) {
  return (next as Function)(new Error("Invalid time format. Use HH:mm (24h) format."));
    }
    this.time = timeMatch[0];
  }
  // Validate required fields are non-empty
  [
    "title",
    "description",
    "overview",
    "image",
    "venue",
    "location",
    "date",
    "time",
    "mode",
    "audience",
    "agenda",
    "organizer",
    "tags",
  ].forEach((field) => {
    if (!this.get(field) || (Array.isArray(this.get(field)) && this.get(field).length === 0)) {
  return (next as Function)(new Error(`Field '${field}' is required and cannot be empty.`));
    }
  });
  (next as Function)();
});

EventSchema.index({ slug: 1 }, { unique: true }); // Unique index for slug

export const Event: Model<IEvent> =
  mongoose.models.Event || mongoose.model<IEvent>("Event", EventSchema);
