// lib/dbConnect.ts
import mongoose from 'mongoose';

// این متغیر باعث می‌شود در محیط توسعه (Development) 
// از ایجاد چندین اتصال جلوگیری شود
let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  // اگر قبلاً متصل شده‌ایم، همان را برگردان
  if (cached.conn) {
    return cached.conn;
  }

  // اگر در حال ایجاد اتصال هستیم، منتظر بمان تا تمام شود
  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    console.log("🔄 Connecting to MongoDB...");
    cached.promise = mongoose.connect(process.env.MONGODB_URI!, opts)
      .then((mongoose) => {
        console.log("✅ MongoDB Connected Successfully");
        return mongoose;
      })
      .catch((err) => {
        console.error("❌ MongoDB Connection Error:", err);
        cached.promise = null; // در صورت خطا، اجازه بده تلاش مجدد انجام شود
        throw err;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default dbConnect;
