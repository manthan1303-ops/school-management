import { connectDB } from "@/lib/mongodb";
import { CountGreaterThanLetter, CountLessThanLetter, EmailCheking, Gender, NumberGreaterThanLimit, NumberLessThanLimit, PhoneNumberChecking } from "@/lib/validation";
import { Director } from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectDB();
        const director = await Director.find();

        console.log("Director fetched successfully:", director);
        return NextResponse.json({ success: true, data: director }, { status: 200 });
    }
    catch (error) {
        console.error("Error fetching director:", error);
        return NextResponse.json({ success: false, error: "Failed to fetch teachers" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const body = await request.json();

        const { firstname, lastname, birth, age, gender, email, phone, city, filename } = body;
        console.log("Received Director Data: ", body);

        // if (!firstname || !lastname || !email || !phone || !address) {
        //     return NextResponse.json({
        //         success: false,
        //         error: "Missing Fields"
        //     }, { status: 401 })
        // }

        const Name = CountLessThanLetter(firstname && lastname, 3, "Firstname or Lastname must be letter greater than 3");
        const Email = EmailCheking(email, "Invalide Email Address");
        const Birth = NumberGreaterThanLimit(birth, 10, "Birthdate must be less than 10 charater");
        const Age = NumberLessThanLimit(age, 25, "Age must be graeter than 25 year old");
        const Genders = Gender(gender, "Gender must be equal Male, Female or Other");
        const City = CountLessThanLetter(city, 3, "City must be greater than 3 charater");
        const Phone = PhoneNumberChecking(phone, "Phonenumber must be min 10 charater or max 14 charater");

        if (Name || Birth || Age || Genders || Email || City || Phone) {
            return NextResponse.json({ success: false, error: Name || Birth || Age || Genders || Email || City || Phone }, { status: 400 })
        }

        const newDirector = new Director({ firstname, lastname, birth, age, gender, email, phone, city, filename });
        await newDirector.save();

        console.log("Director Create Successfully: ", newDirector);
        return NextResponse.json({ success: true, message: "Director added successfully", data: newDirector },
            { status: 201 });
    }
    catch (error) {
        console.error("Error creating director:", error);
        return NextResponse.json({ success: false, error: "Failed to create director" }, { status: 500 }
        );
    }
}