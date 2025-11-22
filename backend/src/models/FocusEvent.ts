import mongoose, { Document, Schema } from 'mongoose';

export interface IFocusEvent extends Document {
  userId: string;
  type: 'focus' | 'distract';
  timestamp: Date;
  appName?: string;
  website?: string;
}

const FocusEventSchema: Schema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ['focus', 'distract'],
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
      index: true,
    },
    appName: {
      type: String,
    },
    website: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IFocusEvent>('FocusEvent', FocusEventSchema);

