import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/mongodb";
import {User} from "../../../model/User";
import { sendVerificationEmail } from "@/lib/mail";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    // 1. اعتبارسنجی ورودی‌ها
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "All fields (name, email, password) are required." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    await connectDB();

    // 2. بررسی تکراری نبودن ایمیل
    const existingUser = await User.findOne({ email: email.toLowerCase() });

    // اگر کاربر وجود دارد و قبلاً وریفای شده، خطا می‌دهیم
    if (existingUser && existingUser.isVerified) {
      return NextResponse.json(
        { error: "Email is already registered. Please login." },
        { status: 400 }
      );
    }

    // 3. هش کردن پسورد و تولید کد ۶ رقمی
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // تولید کد تصادفی ۶ رقمی
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    // انقضا برای ۱۰ دقیقه بعد
    const verificationCodeExpires = new Date(Date.now() + 10 * 60 * 1000);

    // 4. اگر کاربر ثبت‌نام ناتمام داشته، آپدیتش می‌کنیم؛ در غیر این صورت کاربر جدید می‌سازیم
    if (existingUser && !existingUser.isVerified) {
      existingUser.name = name;
      existingUser.password = hashedPassword;
      existingUser.verificationCode = verificationCode;
      existingUser.verificationCodeExpires = verificationCodeExpires;
      await existingUser.save();
    } else {
      await User.create({
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: "user",
        isVerified: false,
        verificationCode,
        verificationCodeExpires,
      });
    }

    // 5. ارسال کد به ایمیل
    await sendVerificationEmail(email.toLowerCase(), verificationCode);

    return NextResponse.json(
      { message: "Registration successful. Please check your email for the verification code." },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Register Error:", error);
    return NextResponse.json(
      { error: "Something went wrong during registration." },
      { status: 500 }
    );
  }
}
