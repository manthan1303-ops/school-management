import { connectDB } from "@/lib/mongodb";
import { CountGreaterThanLetter } from "@/lib/validation";
import { Room, School } from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectDB();
        const rooms = await Room.find().populate('teacherId', 'firstname lastname').populate('schoolId', 'schoolname');

        console.log("Room fetched successfully:", rooms);
        return NextResponse.json({ success: true, data: rooms }, { status: 200 });
    }
    catch (error) {
        console.error("Error fetching teachers:", error);
        return NextResponse.json({ success: false, error: "Failed to fetch Room" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const body = await request.json();

        const { schoolId, roomname, teacherId,totalstudents } = body;
        console.log("Received Room Data: ", body);

        // if (!roomname || !teacherId) {
        //     return NextResponse.json({
        //         success: false,
        //         error: "Missing Fields"
        //     }, { status: 401 })
        // }

        // const Name = CountGreaterThanLetter(roomname, 6, "roomname must be letter less than 6 charater");

        // if (Name) {
        //     return NextResponse.json({ success: false, error: Name }, { status: 400 })
        // }

        // if (Roomname.length > 4) {
        //     return NextResponse.json({ success: false, error: "Roomname must be letter less than 4"})
        // }

        const newRoom = new Room({ schoolId, roomname, teacherId, totalstudents })
        await newRoom.save();

        let currentSchool = await School.findById(schoolId);

        if (currentSchool) {
            currentSchool.totalclasses += 1;
            const data = await currentSchool.save();
            console.log({ data });
            // Use the 'data' (the saved document)
        }

        console.log("Room Create Successfully: ", newRoom);
        return NextResponse.json({ success: true, message: "Teacher added successfully", data: newRoom },
            { status: 201 });
    }
    catch (error) {
        console.error("Error creating teacher:", error);
        return NextResponse.json({ success: false, error: "Failed to create teacher" }, { status: 500 }
        );
    }
}