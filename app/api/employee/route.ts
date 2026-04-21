import { connectDB } from "@/lib/mongodb";
import { CountGreaterThanLetter, CountLessThanLetter, DateGreaterthanLimit, EmailCheking, Gender, NumberGreaterThanLimit, NumberLessThanLimit, PhoneNumberChecking } from "@/lib/validation";
import { Employee } from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectDB();
        const employee = await Employee.find();
        console.log("Employee fetched successfully:", employee);
        return NextResponse.json({ success: true, data: employee }, { status: 200 });
    } catch (error) {
        console.error("Error fetching employee:", error);
        return NextResponse.json({ success: false, error: "Failed to fetch employee" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const body = await request.json();
        const { firstname, lastname, birth, age, gender, city, email, phone, role, salary, hireDate, filename } = body;
        console.log("Received employee data:", body);

        // if (!name || !role || !address || !email || !phone || !salary || !hireDate || !url) {
        //     return NextResponse.json({
        //         success: false,
        //         error: "Missing Fields"
        //     }, { status: 401 })
        // }

        const Name = CountLessThanLetter(firstname && lastname, 3, "Firstname or Lastname must be grater than 3 letters");
        const Birth = NumberGreaterThanLimit(birth, 10, "Birthdate must be less than 10 characters");
        const Age = NumberLessThanLimit(age, 25, "Age mudt be grater than 25 year old");
        const Genders = Gender(gender, "Gender must be equal Male, Female or Other");
        const City = CountLessThanLetter(city, 3, "City must be greater than 3 letters");
        const Email = EmailCheking(email, "Invailde Email Address");
        const Phone = PhoneNumberChecking(phone, "Phonenumber must be min 10 charater or max 14 charater");
        const Roles = CountLessThanLetter(role, 3, "Role must be greater than 3 letters");
        const Salary = NumberGreaterThanLimit(salary, 100000, "Salary must be less than 100000");
        const HireDates = NumberGreaterThanLimit(hireDate, 10, "Hiredate must be less than 10 characters");

        if (Name || Birth || Age || Genders || City || Email || Phone || Roles || Salary || HireDates) {
            return NextResponse.json({ success: false, error: Name || Birth || Age || Genders || City || Email || Phone || Roles || Salary || HireDates }, { status: 400 })
        }

        const newEmployee = new Employee({ firstname, lastname, birth, age, gender, city, email, phone, role, salary, hireDate, filename });
        await newEmployee.save();

        console.log("Employee created successfully:", newEmployee);

        return NextResponse.json({ success: true, message: "Post added successfully", data: newEmployee },
            { status: 201 });

    } catch (error) {
        console.error("Error creating employee:", error);
        return NextResponse.json({ success: false, error: "Failed to create employee" }, { status: 500 }
        );
    }
}