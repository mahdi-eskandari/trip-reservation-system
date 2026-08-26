import mongoose, { Schema, model, models } from 'mongoose';

export interface IBooking {
  user: mongoose.Types.ObjectId;
  trip: mongoose.Types.ObjectId;
  seatNumber: number;
  passengerName: string;
  passengerNationalId: string;
  passengerPhone: string;
  trackingCode: string;
  status: 'confirmed' | 'cancelled';
  createdAt?: Date;
  updatedAt?: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    trip: {
      type: Schema.Types.ObjectId,
      ref: 'Trip',
      required: [true, 'Trip ID is required'],
    },
    seatNumber: {
      type: Number,
      required: [true, 'Seat number is required'],
      min: [1, 'Invalid seat number'],
    },
    passengerName: {
      type: String,
      required: [true, 'Passenger name is required'],
      trim: true,
    },
    passengerNationalId: {
      type: String,
      required: [true, 'Passenger national ID is required'],
      trim: true,
    },
    passengerPhone: {
      type: String,
      required: [true, 'Passenger phone number is required'],
      trim: true,
    },
    trackingCode: {
      type: String,
      required: [true, 'Tracking code is required'],
      unique: true,
    },
    status: {
      type: String,
      enum: ['confirmed', 'cancelled'],
      default: 'confirmed',
    },
  },
  { timestamps: true }
);

// Compound unique index to prevent double booking of the same seat on a trip
bookingSchema.index({ trip: 1, seatNumber: 1 }, { unique: true });

export const Booking = models.Booking || model<IBooking>('Booking', bookingSchema);
