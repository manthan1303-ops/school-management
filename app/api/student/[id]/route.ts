import { connectDB } from "@/lib/mongodb";
import { CountGreaterThanLetter, CountLessThanLetter, DateGreaterthanLimit, Gender, NumberGreaterThanLimit, PhoneNumberChecking } from "@/lib/validation";
// import {Class} from "@/module";
import {Fees, School} from "@/module";
import {Mark} from "@/module";
import {Student} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;
        await connectDB();
        const student = await Student.findById(id);

        if (!student) {
            return NextResponse.json({ success: false, error: "Student not found" }, { status: 404 });
        }
        console.log("Student fetched successfully:", student);
        return NextResponse.json({ success: true, data: student }, { status: 200 });

        } catch (error) {
            console.error("Error fetching student:", error);
            return NextResponse.json({ success: false, error: "Failed to fetch student" }, { status: 500 });
    }
}

export async function PUT (request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const body = await request.json();
        const { firstname, lastname, age, birth, gender, address, phone, schoolId, roomId, filename } = body;
        console.log("Received student data for update:", body);

        // const NameLength = CountLessThanLetter(name, 3, "Name must have greater than to 3 charater");
        
        // if (NameLength) {
        //     return NextResponse.json({ success: false, error: NameLength }, { status: 400 });
        // }

        // const Age = NumberGreaterThanLimit(age, 18, "Age must been lesser than 18 year old");

        // if (Age) {
        //     return NextResponse.json({ success: false, error: Age}, { status:400 })
        // }

        // const Birth = DateGreaterthanLimit(birth, 10, "BirthDate must be less than 10 charater");

        // if (Birth) {
        //     return NextResponse.json({ success: false, error: Birth}, { status:400 })
        // }

        // const Genders = Gender(gender, "Gender must be equal male, female or other");

        // if (Genders) {
        //     return NextResponse.json({success: false, error: Genders}, { status: 400 })
        // }

        // const Address = CountGreaterThanLetter(address, 10, "Address must be less than 10 charater");

        // if (Address) {
        //     return NextResponse.json({success: false, error: Address}, { status: 400 })
        // }

        // const Phone = PhoneNumberChecking(phone, "Phonenumber must be min 10 charater or max 14 charater")

        // if (Phone) {
        //     return NextResponse.json({success: false, error: Phone}, {status: 400})
        // }

        const updatedStudent = await Student.findByIdAndUpdate(
            params.id,
            { firstname, lastname, age, birth, gender, address, phone, schoolId, roomId, filename },
            { new: true }
        );

        if (!updatedStudent) {
            return NextResponse.json({ success: false, error: "Student not found" }, { status: 404 });
        }

        console.log("Student updated successfully:", updatedStudent);
        return NextResponse.json({ success: true, message: "Student updated successfully", data: updatedStudent },
            { status: 200 });

    } catch (error) {
        console.error("Error updating student:", error);
        return NextResponse.json({ success: false, error: "Failed to update student" }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;

        await connectDB();
        
        // const prevClass = await Class.findOne({studentId: params.id});
        // if (prevClass) {
        //     return NextResponse.json({ success: false, error: "StudentId using in class data"});
        // }
        
        const prevFees = await Fees.findOne({studentId: params.id});
        if (prevFees) {
            return NextResponse.json({ success: false, error: "StudentId using in fees data"});
        }
        
        const prevMark = await Mark.findOne({studentId: params.id});
        if (prevMark) {
            return NextResponse.json({ success: false, error: "StudentId using in mark data"});                
        }
        
        const deletedStudent = await Student.findByIdAndDelete(id);
        if (!deletedStudent) {
            return NextResponse.json({ success: false, error: "Student not found" }, { status: 404 });
        }

        let deletedSchool = await School.findById(deletedStudent.schoolId);

        if (deletedSchool) {
            deletedSchool.totalstudents -= 1;
            const data = await deletedSchool.save();
            console.log({ data });
        }

        console.log("Student deleted successfully:", deletedStudent);
        return NextResponse.json({ success: true, message: "Student deleted successfully" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting student:", error);
        return NextResponse.json({ success: false, error: "Failed to delete student" }, { status: 500 });
    }
}   
