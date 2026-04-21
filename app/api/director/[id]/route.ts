import { connectDB } from "@/lib/mongodb";
import { CountLessThanLetter, EmailCheking, Gender, NumberGreaterThanLimit, NumberLessThanLimit, PhoneNumberChecking } from "@/lib/validation";
import {Director} from "@/module";
import {School} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;

        await connectDB();
        const director = await Director.findById(id);

        if (!director) {
            return NextResponse.json({ success: false, error: "Director not found" }, { status: 404 });
        }
        console.log("Director fetched successfully:", director);
        return NextResponse.json({ success: true, data: director }, { status: 200 });

    } catch (error) {
        console.error("Error fetching director:", error);
        return NextResponse.json({ success: false, error: "Failed to fetch director" }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const body = await request.json();
        const { firstname, lastname, birth, age, gender, email, phone, city, filename } = body;  
        console.log("Received director data for update:", body);

        const Name = CountLessThanLetter(firstname && lastname, 3, "Firstname or Lastname must be letter greater than 3");
        const Birth = NumberGreaterThanLimit(birth, 10, "Birthdate must be less than 10 charater");
        const Age = NumberLessThanLimit(age, 25, "Age must be graeter than 25 old");
        const Genders = Gender(gender, "Gender must be equal Male, Female or Other");
        const Email = EmailCheking(email, "Invalide Email Address");
        const Phone = PhoneNumberChecking(phone, "Phone number must be min 10 charater or max 14 charater");
        const City = CountLessThanLetter(city, 3, "City must be greater than 3 charater");

        if (Name || Birth || Age || Genders || Email || Phone || City) {
            return NextResponse.json({
                success: false,
                error: Name || Birth || Age || Genders || Email || Phone || City
            }, { status: 400 }
            )
        }

        const updatedDirector = await Director.findByIdAndUpdate(
            params.id,
            { firstname, lastname, birth, age, gender, email, phone, city, filename },
            { new: true }
        );

        if (!updatedDirector) {
            return NextResponse.json({ success: false, error: "Director not found" }, { status: 404 });
        }

        console.log("Student updated successfully:", updatedDirector);
        return NextResponse.json({ success: true, message: "Director updated successfully", data: updatedDirector },
            { status: 200 });

    } catch (error) {
        console.error("Error updating director:", error);
        return NextResponse.json({ success: false, error: "Failed to update director" }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();

        const prevSchool = await School.findOne({ directorId: params.id });
        if (prevSchool) {
            return NextResponse.json({ success: false, error: "DirectorId using in school data" });
        }

        const deletedDirector = await Director.findByIdAndDelete(params.id);
        if (!deletedDirector) {
            return NextResponse.json({ success: false, error: "Director not found" }, { status: 404 });
        }

        console.log("Director deleted successfully:", deletedDirector);
        return NextResponse.json({ success: true, message: "Student deleted successfully" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting director:", error);
        return NextResponse.json({ success: false, error: "Failed to delete director" }, { status: 500 });
    }
}   
