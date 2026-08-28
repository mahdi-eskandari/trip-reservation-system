import mongoDB from "../../../lib/mongodb"
import  User  from "../../model/User"
import  {Trip}  from "../../model/Trip"
import { NextResponse } from "next/server"
import next from "next"
import { availableMemory } from "process"


export async function POST(req: Request) {
    try {
        await mongoDB()

        const {busType, capacity, departureTime, destination, duration, origin, price, isPopular, hasWifi, hasAirConditioning, hasPowerOutlet, company} = await req.json()


          if (
      !busType ||
      !capacity ||
      !departureTime ||
      !destination ||
      !duration ||
      !origin ||
      !price ||
      !company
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

    if (!["Royal Safar", "Hamsafar", "Iran Peyma", "Seir o Safar"].includes(company)) {
      return NextResponse.json(
        { message: "Bus type must be Royal Safar or Hamsafar or Iran Peyma or Seir o Safar." },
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

    if (numericPrice < 20 || numericPrice > 2000) {
      return NextResponse.json(
        { message: "Price must be between 20 and 2000 dalers." },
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
            isPopular,
            hasWifi,
            hasAirConditioning,
            hasPowerOutlet,
            company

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


export async function GET(req: Request) {
  try {
        await mongoDB()

    const { searchParams } = new URL(req.url);
    const from = searchParams.get("from");
    const to = searchParams.get("to");
    const date = searchParams.get("date");

    // Build dynamic query filter
    const query: Record<string, any> = {};

    // Case-insensitive regex search for origin
    if (from && from.trim() !== "") {
      query.origin = { $regex: from.trim(), $options: "i" };
    }

    // Case-insensitive regex search for destination
    if (to && to.trim() !== "") {
      query.destination = { $regex: to.trim(), $options: "i" };
    }

    // Date filtering (checks for matching the whole day: 00:00:00 to 23:59:59)
    if (date && date.trim() !== "") {
      const startOfDay = new Date(date);
      startOfDay.setUTCHours(0, 0, 0, 0);

      const endOfDay = new Date(date);
      endOfDay.setUTCHours(23, 59, 59, 999);

      query.departureTime = {
        $gte: startOfDay,
        $lte: endOfDay,
      };
    }

    console.log("Applied Mongoose Filter Query:", query);

    const trips = await Trip.find(query).sort({ departureTime: 1 });

    return NextResponse.json(trips, { status: 200 });
  } catch (error) {
    console.error("Error fetching trips:", error);
    return NextResponse.json(
      { message: "Failed to fetch trips" },
      { status: 500 }
    );
  }
}