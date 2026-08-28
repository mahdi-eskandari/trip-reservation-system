import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/mongodb";
import  User  from "../../../model/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
  try {
    const {email, password} = await req.json()
    if(!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }
    
        const normalizedEmail = email.toLowerCase().trim()

         await dbConnect()

        const user = await User.findOne({email: normalizedEmail})
        if(!user) {
                return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 404 }
      );
        }

        const passwordMatches = await bcrypt.compare(
          password,
          user.password
        )

        if(!passwordMatches) {
           return NextResponse.json(
    { error: "Invalid email or password." },
    { status: 401 }
  );
        }


        const token = jwt.sign({
          userId: user._id.toString(),
          email: normalizedEmail,
          role: user.role || "user"
        },
        process.env.JWT_SECRET as string,
        {
          expiresIn: "7d"
        }
      )

      
      
      const response = NextResponse.json(
        { message: "login successful." },
        { status: 200 }
      )
      response.cookies.delete("token");
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // ۷ روز به ثانیه
      path: "/",
    })


    return response
  } catch (error) {
    console.error("Login Error:", error);
    return NextResponse.json(
      { error: "Something went wrong during login." },
      { status: 500 }
    );
  }
}
