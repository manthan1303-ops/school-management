import { connectDB } from "@/lib/mongodb";
import { CountGreaterThanLetter, CountLessThanLetter, DateGreaterthanLimit, Gender, NumberGreaterThanLimit, PhoneNumberChecking } from "@/lib/validation";
import { Room, School, Student } from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const students = await Student.find().populate('schoolId', 'schoolname').populate('roomId', 'roomname');

        console.log("Students fetched successfully:", students);

        return NextResponse.json({ success: true, data: students }, { status: 200 });

    } catch (error: any) {

        console.error("Error fetching students:", error);

        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const body = await request.json();
        const { firstname, lastname, age, birth, gender, address, phone, schoolId, roomId, filename } = body;
        console.log("Received student data:", body);
        // if (!name || !age || !birth || !gender || !std || !address || !phone || !schoolId || !url) {
        //     return NextResponse.json({
        //         success: false,
        //         error: "Missing Fields"
        //     }, { status: 401 });
        // }

        const NameLength = CountLessThanLetter(body.name, 3, "Name must have greater than to 3 charater");
        console.log(" =============================", NameLength);
        if (NameLength) {
            return NextResponse.json({ success: false, error: NameLength }, { status: 400 });
        }

        // const Age = NumberGreaterThanLimit(age, 18, "Age must been lesser than 18 year old");

        // if (Age) {
        //     return NextResponse.json({ success: false, error: Age }, { status: 400 })
        // }

        // const Birth = DateGreaterthanLimit(birth, 10, "BirthDate must be less than 10 charater");

        // if (Birth) {
        //     return NextResponse.json({ success: false, error: Birth }, { status: 400 })
        // }

        // const Genders = Gender(gender, "Gender must be equal male, female or other");

        // if (Genders) {
        //     return NextResponse.json({ success: false, error: Genders }, { status: 400 })
        // }

        // const Address = CountGreaterThanLetter(address, 10, "Address must be less than 10 charater");

        // if (Address) {
        //     return NextResponse.json({ success: false, error: Address }, { status: 400 })
        // }

        const Phone = PhoneNumberChecking(phone, "Phonenumber must be min 10 charater or max 14 charater")

        if (Phone) {
            return NextResponse.json({ success: false, error: Phone }, { status: 400 })
        }


        // if (name.length < 3) {
        //     return NextResponse.json({ success: false, error: "name must be letter greater than 3" }, { status:500 })
        // }

        // if (age > 18) {
        //     return NextResponse.json({ success: false, error: "Age must be number less than or equal 2" }, { status: 500 })
        // }

        // if (birth.length != 10) {
        //     return NextResponse.json({ success: false, error: " Birth must be letter equal 10" }, { status: 500 })
        // }

        // if (gender != "male" && gender != "female") {
        //     return NextResponse.json({ success: false, error: "Gender must be equal male or female " }, { status: 500 })
        // }

        // if (address.length > 10) {
        //     return NextResponse.json({ success: false, error: "Address must be less than 10 " }, { status: 500 })
        // }

        // if (phone.length != 10) {
        //     return NextResponse.json({ success: false, error: "Phone must be number equal 10 " }, { status: 500 })
        // }


        const newStudent = new Student({ firstname, lastname, age, birth, gender, address, phone, schoolId, roomId, filename });
        await newStudent.save();

        let currentSchool = await School.findById(schoolId);

        if (currentSchool) {
            currentSchool.totalstudents += 1;
            const data = await currentSchool.save();
            console.log({ data });
            // Use the 'data' (the saved document)
        }

        let currentRoom = await Room.findById(roomId);

        if (currentRoom) {
            currentRoom.totalstudents += 1;
            const data = await currentRoom.save();
            console.log({ data });
            // Use the 'data' (the saved document)
        }


        console.log("Student created successfully:", newStudent);

        return NextResponse.json({ success: true, message: "Post added successfully", data: newStudent },
            { status: 201 });

    } catch (error) {
        console.error("Error creating student:", error);
        return NextResponse.json({ success: false, error: "Failed to create student" }, { status: 500 }
        );
    }
}