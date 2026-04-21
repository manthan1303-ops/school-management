import { connectDB } from "@/lib/mongodb";
import { Building, School } from "@/module";
import { Room } from "@/module";
import { Student } from "@/module"
import { NextResponse } from "next/server";

export async function GET(request: Request, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;
        await connectDB();
        const room = await Room.findById(id).populate('teacherId', 'name');

        if (!room) {
            return NextResponse.json({ success: false, error: "Room not found" }, { status: 404 });
        }
        console.log("Room fetched successfully:", room);
        return NextResponse.json({ success: true, data: room }, { status: 200 });

    } catch (error) {
        console.error("Error fetching room:", error);
        return NextResponse.json({ success: false, error: "Failed to fetch room" }, { status: 500 });
    }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const body = await request.json();

        const { schoolId, roomname, teacherId, totalstudents } = body;
        console.log("Received Room data for update: ", body);

        if (roomname.length > 6) {
            return NextResponse.json({ success: false, error: "Roomname must be letter less than 6" })
        }

        const updatedRoom = await Room.findByIdAndUpdate(
            params.id,
            { schoolId, roomname, teacherId, totalstudents },
            { new: true }
        );

        if (!updatedRoom) {
            return NextResponse.json({ success: false, error: "Room not found" }, { status: 404 });
        }
        console.log("Room updated successfully:", updatedRoom);
        return NextResponse.json({ success: true, message: "Room updated successfully", data: updatedRoom },
            { status: 200 });

    } catch (error) {
        console.error("Error updating room:", error);
        return NextResponse.json({ success: false, error: "Failed to update room" }, { status: 500 });
    }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;
        await connectDB();

        const prevStudent = await Student.findOne({ roomId: params.id });
        if (prevStudent) {
            return NextResponse.json({ success: false, error: "RoomId using in school data" });
        }

        // let currentSchool = await School.findById(prevStudent.schoolId);

        // if (currentSchool) {
        //     currentSchool.totalclasses -= 1;
        //     const data = await currentSchool.save();
        //     console.log({ data });
        //     // Use the 'data' (the saved document)
        // }

        const deletedRoom = await Room.findByIdAndDelete(id);

         
        let deletedSchool = await School.findById(deletedRoom?.schoolId);
        if (deletedSchool) {
            deletedSchool.totalclasses -= 1;
            const data = await deletedSchool.save();
            console.log({ data });
            // Use the 'data' (the saved document)
        }


        console.log("Room deleted successfully:", deletedRoom);
        return NextResponse.json({ success: true, message: "Student deleted successfully" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting room:", error);
        return NextResponse.json({ success: false, error: "Failed to delete room" }, { status: 500 });
    }
}









//growing things up