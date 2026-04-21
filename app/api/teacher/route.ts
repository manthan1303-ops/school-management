import { connectDB } from "@/lib/mongodb";
import { CountGreaterThanLetter, CountLessThanLetter, EmailCheking, Gender, NumberGreaterThanLimit, NumberLessThanLimit, PhoneNumberChecking } from "@/lib/validation";
import { School, Teacher } from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectDB();
        const teachers = await Teacher.find().populate('subjectId', 'subjectname').populate('schoolId', 'schoolname');

        console.log("Teachers fetched successfully:", teachers);
        return NextResponse.json({ success: true, data: teachers }, { status: 200 });
    }
    catch (error) {
        console.error("Error fetching teachers:", error);
        return NextResponse.json({ success: false, error: "Failed to fetch teachers" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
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

        if (Name || Age || Birth || Genders || Address || Phone || Eduction) {
            return NextResponse.json({ success: false, error: Name || Age || Birth || Genders || Address || Phone || Eduction }, { status: 400 })
        }
        // console.log("Received teacher data:", body);

        // if(!firstname || !lastname || !age || !birth || !gender || !address || !phone || !eduction || !subjectId || !schoolId){
        //     return NextResponse.json({
        //         success: false,
        //         error: "Missing Fields"
        //     },{status: 401});
        // }

        // if (age < 22) {
        //     return NextResponse.json({ success: false, error: "Age must be number greater than 3" }, { status: 500 })
        // }


        const newTeacher = new Teacher({ firstname, lastname, age, birth, gender, address, phone, eduction, schoolId, subjectId, filename });

        // console.log("◆◆◆◆◆◆◆◆ This is testing of ", newTeacher)
        await newTeacher.save();

        let currentSchool = await School.findById(schoolId);

        if (currentSchool) {
            currentSchool.totalteachers += 1;
            const data = await currentSchool.save();
            console.log({ data });
            // Use the 'data' (the saved document)
        }

        return NextResponse.json({ success: true, message: "Teacher added successfully", data: newTeacher },
            { status: 201 });
    }
    catch (error) {
        console.error("Error creating teacher:", error);
        return NextResponse.json({ success: false, error: "Failed to create teacher" }, { status: 500 }
        );
    }
}