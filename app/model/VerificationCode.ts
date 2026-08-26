import mongoose, { Schema, model, models, Model } from 'mongoose';

export interface IVerificationCode {
  email: string;
  code: string;
  purpose: "register";
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const verificationCodeSchema = new Schema<IVerificationCode>(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    code: {
      type: String,
      required: true,
    },

    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// جلوگیری از خطای OverwriteModelError در Next.js development mode
const VerificationCode: Model<IVerificationCode> =
  mongoose.models.VerificationCode ||
  mongoose.model<IVerificationCode>(
    "VerificationCode",
    verificationCodeSchema
  );

export default VerificationCode;


