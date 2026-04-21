import { connectDB } from "@/lib/mongodb";
import { EmailCheking } from "@/lib/validation";
import { User } from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;

        await connectDB();
        const user = await User.findById(id);

        if (!user) {
            return NextResponse.json({ success: false, error: "Teacher not found" }, { status: 404 });
        }

        console.log("User fetched successfully:", user);
        return NextResponse.json({ success: true, data: user }, { status: 200 });
    }
    catch (error) {
        console.error("Error fetching user:", error);
        return NextResponse.json({ success: false, error: "Failed to fetch user" }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const body = await request.json();
        let { username, email, password, schoolId , filename } = body;

        if(schoolId.length == 0){schoolId = null}

        console.log(body)
        console.log(body.schoolId)

        const Email = EmailCheking(email, "Invalid Email Address");

        if (Email) {
            console.log(email)
            return NextResponse.json({ success: false, error: Email }, { status: 400 })
        }

        console.log("Received user data for update:", body);

        const updatedUser = await User.findByIdAndUpdate(
            params.id,
            { username, email, password, schoolId, filename },
            { new: true }
        );
        if (!updatedUser) {
            return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
        }

        console.log("User updated successfully:", updatedUser);
        return NextResponse.json({ success: true, message: "User updated successfully", data: updatedUser },
            { status: 200 }); 
    }
    catch (error) {
        console.error("Error updating user:", error);
        return NextResponse.json({ success: false, error: "Failed to update user" }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();

        // const prevClass = await Class.findOne({teacherId: params.id});
        // if (prevClass) {
        //     return NextResponse.json({ success: false, error: "TeacherId using in class data"});
        // }

        const deletedUser = await User.findByIdAndDelete(params.id);
        if (!deletedUser) {
            return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
        }
        console.log("User deleted successfully:", deletedUser);
        return NextResponse.json({ success: true, message: "User deleted successfully" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting user:", error);
        return NextResponse.json({ success: false, error: "Failed to delete user" }, { status: 500 });
    }
}