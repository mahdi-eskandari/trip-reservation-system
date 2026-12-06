import connectDB from "../../../../lib/mongodb";
import { Trip } from "../../../model/Trip";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await connectDB();
    const trip = await Trip.findById(id);

    if (!trip) {
      return NextResponse.json(
        { message: "Trip not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(trip, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}
