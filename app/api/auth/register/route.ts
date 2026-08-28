import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/mongodb";
import User from "../../../model/User";
import VerificationCode from "../../../model/VerificationCode";
import { sendVerificationEmail } from "@/lib/mail";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
  try {
    const { username, email, password,code } = await req.json();
    
    if (!username || !email || !password || !code) {
      return NextResponse.json(
        { error: "All fields (username, email, password, code) are required." },
        { status: 400 }
      );
    }
    
    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters long." },
        { status: 400 }
      );
    }
    const normalizedEmail = email.toLowerCase().trim()

    await connectDB();

    const user = await User.findOne({ email: normalizedEmail });

    if (user) {
  return NextResponse.json(
    { error: "Email is already registered. Please login." },
    { status: 400 }
  );
}

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);


const verificationCode = await VerificationCode.findOne({email: normalizedEmail})

if(!verificationCode) {
       return NextResponse.json(
        { error: "Verification code expired or not found." },
        { status: 400 }
      );
}


if(code.trim() !== verificationCode.code) {
         return NextResponse.json(
        { error: "Enter the code correctly." },
        { status: 400 }
      );
}


const registeredUser = await User.create({
  username,
  email: normalizedEmail,
  password: hashedPassword,
  role: "user",
  isVerified: true,
});

    await VerificationCode.deleteMany({ email: normalizedEmail  });

    const token = jwt.sign(
      {
       userId: registeredUser._id.toString(),
       email: registeredUser.email,
       role: registeredUser.role || "user"
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "7d"
      }
    )

    const response = NextResponse.json(
      { message: "Registration successful." },
      { status: 201 }
    )

    response.cookies.set("token", token, {
       httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // ۷ روز به ثانیه
      path: "/",
    })






    return response
  } catch (error: any) {
    console.error("Register Error:", error);
    return NextResponse.json(
      { error: "Something went wrong during registration." },
      { status: 500 }
    );
  }
}














// import { NextResponse } from "next/server";
// import bcrypt from "bcryptjs";
// import dbConnect from "../../../../lib/mongodb";
// import User from "../../../model/User";
// import VerificationCode from "../../../model/VerificationCode";

// export async function POST(req: Request) {
//   try {
//     console.log("1. Register request received");

//     await dbConnect();
//     console.log("2. Database connected");

//     const body = await req.json();
//     console.log("3. Request body parsed:", {
//       email: body.email,
//       username: body.username,
//       hasPassword: Boolean(body.password),
//       hasCode: Boolean(body.code),
//     });

//     const { email, username, password, code } = body;

//     if (!email || !username || !password || !code) {
//       console.log("4. Required fields are missing");

//       return NextResponse.json(
//         { message: "All fields are required." },
//         { status: 400 }
//       );
//     }

//     const normalizedEmail = email.trim().toLowerCase();
//     const normalizedCode = code.trim();

//     console.log("5. Input values normalized");

//     const verificationRecord = await VerificationCode.findOne({
//       email: normalizedEmail,
//     });

//     console.log(
//       "6. Verification record found:",
//       Boolean(verificationRecord)
//     );

//     if (!verificationRecord) {
//       return NextResponse.json(
//         { message: "Verification code not found or expired." },
//         { status: 400 }
//       );
//     }

//     if (verificationRecord.expiresAt < new Date()) {
//       console.log("7. Verification code expired");

//       await VerificationCode.deleteMany({
//         email: normalizedEmail,
//       });

//       return NextResponse.json(
//         { message: "Verification code has expired." },
//         { status: 400 }
//       );
//     }

//     if (normalizedCode !== verificationRecord.code) {
//       console.log("7. Verification code is incorrect");

//       return NextResponse.json(
//         { message: "Invalid verification code." },
//         { status: 400 }
//       );
//     }

//     console.log("7. Verification code is valid");

//     const existingUser = await User.findOne({
//       email: normalizedEmail,
//     });

//     console.log("8. Existing user checked:", Boolean(existingUser));

//     if (existingUser?.isVerified) {
//       console.log("9. Verified user already exists");

//       return NextResponse.json(
//         { message: "An account with this email already exists." },
//         { status: 409 }
//       );
//     }

//     console.log("9. Starting password hashing");

//     const hashedPassword = await bcrypt.hash(password, 12);

//     console.log("10. Password hashed successfully");

//     if (existingUser && !existingUser.isVerified) {
//       console.log("11. Updating unverified user");

//       existingUser.username = username.trim();
//       existingUser.password = hashedPassword;
//       existingUser.isVerified = true;

//       await existingUser.save();

//       console.log("12. Unverified user updated successfully");
//     } else {
//       console.log("11. Creating new user");

//       await User.create({
//         email: normalizedEmail,
//         username: username.trim(),
//         password: hashedPassword,
//         isVerified: true,
//       });

//       console.log("12. New user created successfully");
//     }

//     console.log("13. Deleting verification code");

//     await VerificationCode.deleteMany({
//       email: normalizedEmail,
//     });

//     console.log("14. Verification code deleted");

//     return NextResponse.json(
//       { message: "Account created successfully." },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error("Register error:", error);

//     return NextResponse.json(
//       { message: "Internal server error." },
//       { status: 500 }
//     );
//   }
// }
