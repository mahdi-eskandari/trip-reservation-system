import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/mongodb";
import User from "../../../model/User";
import VerificationCode from "../../../model/VerificationCode";
import crypto from "crypto"
import { sendVerificationEmail } from "../../../../lib/mail";

export async function POST(req: Request) {
  try {
    await dbConnect();

    const body = await req.json();
    const { email } = body;

    if (!email ) {
      return NextResponse.json(
        { message: "Email are required." },
        { status: 400 }
      );
    }

    const user = await User.findOne({ email })

    if (user) {
      return NextResponse.json(
        { message: "An account with this email already exists." },
        { status: 409 }
      );
    }

    
    await VerificationCode.deleteMany({ email });
    
    //ساخت کد 6 رقمی
    const verificationCode = crypto.randomInt(100000, 1000000).toString();

    await VerificationCode.create({
     email: email,
     code: verificationCode,
     expiresAt: new Date(Date.now() + 10 * 60 * 1000) // ۱۰ دقیقه بعد
   })


   
    console.log("verificationCode:", verificationCode)
sendVerificationEmail(email, verificationCode).catch((err) => {
  console.error("Background email sending failed:", err);
});

    




    return NextResponse.json(
     { message: "Verification code sent successfully." },
     { status: 200 }
    );
  } catch (error) {
    console.error("Verify error:", error);
    return NextResponse.json(
      { message: "Internal server error." },
      { status: 500 }
    );
  }
}
