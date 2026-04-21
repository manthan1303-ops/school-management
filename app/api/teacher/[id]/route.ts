import { connectDB } from "@/lib/mongodb";
import { CountLessThanLetter, EmailCheking, Gender, NumberGreaterThanLimit, NumberLessThanLimit, PhoneNumberChecking } from "@/lib/validation";
// import {Class} from "@/module";
import Subject from "@/module/Subject";
import { School, Teacher } from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;

        await connectDB();
        const teacher = await Teacher.findById(id);

        if (!teacher) {
            return NextResponse.json({ success: false, error: "Teacher not found" }, { status: 404 });
        }

        console.log("Teacher fetched successfully:", teacher);
        return NextResponse.json({ success: true, data: teacher }, { status: 200 });
    }
    catch (error) {
        console.error("Error fetching teacher:", error);
        return NextResponse.json({ success: false, error: "Failed to fetch teacher" }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const body = await request.json();
        const { firstname, lastname, age, birth, gender, address, phone, eduction, subjectId, schoolId, filename } = body;

        const Name = CountLessThanLetter(firstname && lastname, 3, "Name must have greater than to 3 charater")
        const Age = NumberLessThanLimit(age, 25, "Age must been greater than 25 year old");
        const Birth = NumberGreaterThanLimit(birth, 10, "BirthDate must be less than 10 charater");
        const Genders = Gender(gender, "Gender must be equal male, female or other");
        const Address = CountLessThanLetter(address, 3, "Address must be less than 10 charater");
        const Phone = PhoneNumberChecking(phone, "Phonenumber must be min 10 charater or max 14 charater")
        const Eduction = CountLessThanLetter(eduction, 3, "Eduction must be letter Greater than 3 charater");

        if (Name || Age || Birth || Genders || Address || Phone || Eduction ) {
            return NextResponse.json({success: false, error: Name || Age || Birth || Genders || Address || Phone || Eduction }, {status:400})
        }

        console.log("Received teacher data for update:", body);

        const updatedTeacher = await Teacher.findByIdAndUpdate(
            params.id,
            { firstname, lastname, age, birth, gender, address, phone, eduction, subjectId, schoolId, filename },
            { new: true }
        );



        if (!updatedTeacher) {
            return NextResponse.json({ success: false, error: "Teacher not found" }, { status: 404 });
        }

        console.log("Teacher updated successfully:", updatedTeacher);
        return NextResponse.json({ success: true, message: "Teacher updated successfully", data: updatedTeacher },
            { status: 200 });
    }
    catch (error) {
        console.error("Error updating teacher:", error);
        return NextResponse.json({ success: false, error: "Failed to update teacher" }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();

        // const prevClass = await Class.findOne({teacherId: params.id});
        // if (prevClass) {
        //     return NextResponse.json({ success: false, error: "TeacherId using in class data"});
        // }

        const teacherToDelete = await Teacher.findById(params.id);
        if (!teacherToDelete) {
            return NextResponse.json({ success: false, error: "Teacher not found" }, { status: 404 });
        }

        const deletedTeacher = await Teacher.findByIdAndDelete(params.id);
        if (!deletedTeacher) {
            return NextResponse.json({ success: false, error: "Teacher not found" }, { status: 404 });
        }

        let currentSchool = await School.findById(deletedTeacher?.schoolId);

        if (currentSchool) {
            currentSchool.totalteachers -= 1;
            const data = await currentSchool.save();
            console.log({ data });
            // Use the 'data' (the saved document)
        }

        console.log("Teacher deleted successfully:", deletedTeacher);
        return NextResponse.json({ success: true, message: "Teacher deleted successfully" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting teacher:", error);
        return NextResponse.json({ success: false, error: "Failed to delete teacher" }, { status: 500 });
    }
}