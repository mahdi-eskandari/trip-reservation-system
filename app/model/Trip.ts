import mongoose, { Schema, model, models } from 'mongoose';

export interface ITrip {
  origin: string;
  destination: string;
  departureTime: Date;
  duration: number; // in minutes
  price: number;
  busType: 'VIP' | 'Normal';
  capacity: number;
  availableSeats: number;
  status: 'active' | 'cancelled' | 'completed';
  arrivalTime?: Date;
  createdAt?: Date;
  updatedAt?: Date;
    isPopular: boolean;
    hasWifi:boolean;
    hasAirConditioning: boolean;
    hasPowerOutlet: boolean;
    company: "Royal Safar" | "Hamsafar" | "Iran Peyma" | "Seir o Safar"



}

const tripSchema = new Schema<ITrip>(
  {
    origin: {
      type: String,
      required: [true, 'Origin is required'],
      trim: true,
    },
    destination: {
      type: String,
      required: [true, 'Destination is required'],
      trim: true,
    },
    departureTime: {
      type: Date,
      required: [true, 'Departure time is required'],
    },
    duration: {
      type: Number,
      required: [true, 'Duration is required'],
      min: [1, 'Duration must be greater than 0'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    busType: {
      type: String,
      enum: ['VIP', 'Normal'],
      required: [true, 'Bus type is required'],
    },
    capacity: {
      type: Number,
      required: [true, 'Capacity is required'],
      min: [1, 'Capacity must be at least 1'],
    },
    availableSeats: {
      type: Number,
      required: [true, 'Available seats count is required'],
      min: [0, 'Available seats cannot be negative'],
    },
    status: {
      type: String,
      enum: ['active', 'cancelled', 'completed'],
      default: 'active',
    },
    isPopular: {
     type: Boolean,
     default: false,
     },
     hasWifi: {
type: Boolean,
     default: false,
    },
    hasAirConditioning: {
 type: Boolean,
     default: false,
    },
    hasPowerOutlet: {
type: Boolean,
     default: false,
    },
    company: {
  type: String,
  required: true,
  enum: ["Royal Safar", "Hamsafar", "Iran Peyma", "Seir o Safar"],
  default: "Royal Safar",
}


  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual field: automatically calculates arrival time
tripSchema.virtual('arrivalTime').get(function () {
  if (!this.departureTime || !this.duration) return null;
  return new Date(this.departureTime.getTime() + this.duration * 60 * 1000);
});

export const Trip = models.Trip || model<ITrip>('Trip', tripSchema);
