import mongoDB from "../../../lib/mongodb"
import { User } from "@/app/model/User"
import { Trip } from "@/app/model/Trip"
import { NextResponse } from "next/server"
import next from "next"
import { availableMemory } from "process"


export async function POST(req: Request) {
    try {
        await mongoDB()

        const {busType, capacity, departureTime, destination, duration, origin, price, isPopular} = await req.json()


          if (
      !busType ||
      !capacity ||
      !departureTime ||
      !destination ||
      !duration ||
      !origin ||
      !price ||
      !isPopular
    ) {
      return NextResponse.json(
        { message: "All trip fields are required." },
        { status: 400 }
      );
    }

        if (!["VIP", "Normal"].includes(busType)) {
      return NextResponse.json(
        { message: "Bus type must be VIP or Normal." },
        { status: 400 }
      );
    }

        // تبدیل مقادیر عددی
    const numericCapacity = Number(capacity);
    const numericDuration = Number(duration);
    const numericPrice = Number(price);
    const departureDate = new Date(departureTime);

        // بررسی معتبر بودن عددها و تاریخ
    if (
      Number.isNaN(numericCapacity) ||
      Number.isNaN(numericDuration) ||
      Number.isNaN(numericPrice) ||
      Number.isNaN(departureDate.getTime())
    ) {
      return NextResponse.json(
        { message: "Invalid trip data format." },
        { status: 400 }
      );
    }

       // قوانین بیزینسی سفر
    if (numericCapacity < 10 || numericCapacity > 60) {
      return NextResponse.json(
        { message: "Capacity must be between 10 and 60." },
        { status: 400 }
      );
    }

    if (numericDuration < 30 || numericDuration > 2880) {
      return NextResponse.json(
        { message: "Duration must be between 30 and 2880 minutes." },
        { status: 400 }
      );
    }

    if (numericPrice < 100 || numericPrice > 2000) {
      return NextResponse.json(
        { message: "Price must be between 100 and 2000 dalers." },
        { status: 400 }
      );
    }

    if (departureDate <= new Date()) {
      return NextResponse.json(
        { message: "Departure time must be in the future." },
        { status: 400 }
      );
    }
        const trip = await Trip.create({
            origin: origin.trim(),
            destination: destination.trim(),
            departureTime: departureDate,
            duration: numericDuration,
            price: numericPrice,
            busType,
            capacity: numericCapacity,
            availableSeats: numericCapacity,
            isPopular
        })
    return NextResponse.json(
      {
        message: "Trip created successfully.",
        trip,
      },
      { status: 201 }
    );
        
    } catch (error) {
         console.error("Create trip error:", error);

    return NextResponse.json(
      { message: "Something went wrong while creating the trip." },
      { status: 500 }
    );
    }
}