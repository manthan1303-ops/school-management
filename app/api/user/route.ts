import { connectDB } from "@/lib/mongodb";
import { EmailCheking } from "@/lib/validation";
import { User } from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectDB();
        const users = await User.find().populate('schoolId', 'schoolname');  

        console.log("User fetched successfully:", users);
        return NextResponse.json({ success: true, data: users }, { status: 200 });
    } 
    catch (error) {
        console.error("Error fetching users:", error);
        return NextResponse.json({success: false, error:"Failed to fetch users"}, { status: 500 });
    }   
}

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const body = await request.json();
        const { username, email, password, schooId, filename } = body;
        console.log("Received teacher data:", body);
        // console.lo

        // if(!name || !age || !birth || !gender || !email || !address || !phone || !eduction || !subjectId || !url){
        //     return NextResponse.json({
        //         success: false,
        //         error: "Missing Fields"
        //     },{status: 401});
        // }

        const Email = EmailCheking(email, "Invalid Email Address");

        if (Email) {
            console.log(email)
            return NextResponse.json({success: false, error: Email}, {status: 400})
        }


        // if (name.length < 3) {
        //     return NextResponse.json({ success: false, error: "Name must be letter greater than 3" }, { status: 500 } )
        // }

        // if (age < 22) {
        //     return NextResponse.json({ success: false, error: "Age must be number greater than 3" }, { status: 500 })
        // }

        // if (birth.length != 10) {
        //     return NextResponse.json({ success: false, error: "Birth must be letter not equal 10"}, { status: 500 })
        // }

        // if (gender != "male" && gender != "female") {
        //     return NextResponse.json({ success: false, error: "Gender must be letter not equal male or female" }, { status: 500 })
        // }

        // if (email.length > 25) {
        //     return NextResponse.json({ success: false, error: "Email must be letter less then 25" }, { status: 500 })
        // }

        // if (address.length > 10) {
        //     return NextResponse.json({ success: false, error: "Address must be less than 10" }, { status: 500 })
        // }

        // if (phone.length > 10) {
        //     return NextResponse.json({ success: false, error: "Phone must be number greater than 10" }, { status: 500 })
        // }

        // if (eduction.length > 5) {
        //     return NextResponse.json({ success: false, error: "Eduction must be letter less than or equal 5" }, { status: 500 })
        // }
        
        // const existingUser = await User.find({ email });
        // if (existingUser) {
        //     return NextResponse.json(
        //         { success: false, error: "Email already registered" },
        //         { status: 400 }
        //     );
        // }

        const newUser = new User({ username, email, password, schooId, filename });
        
        
        await newUser.save();
        
        console.log("User created successfully:", newUser);

        return NextResponse.json({ success: true, message: "User added successfully", data: newUser },
            { status: 201 });
    } 
    catch (error) {
        console.error("Error creating teacher:", error);
        return NextResponse.json({ success: false, error: "Failed to create User" }, { status: 500 }
        ); 
    }
}