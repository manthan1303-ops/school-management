import { connectDB } from "@/lib/mongodb";
import { CountGreaterThanLetter, CountLessThanLetter, EmailCheking, NumberGreaterThanLimit, PhoneNumberChecking } from "@/lib/validation";
import {School} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectDB();
        
        const school = await School.find().populate('directorId', 'firstname');
        console.log("School fetched successfully:", school);
        return NextResponse.json({ success: true, data: school }, { status: 200 });
    } catch (error) {
        console.error("Error fetching school:", error);
        return NextResponse.json({success: false, error:"Failed to fetch school"}, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const body = await request.json();
        const { schoolname, address, phone, email, ownername, directorId, totalclasses, totalteachers, totalstudents, filename } = body;
        console.log("Received school data:", body);
        // if( !schoolname || !address || !phone || !email || !ownername || !directorId || !totalclasses || !totalteachers || !totalstudents || !url ){
        //     return NextResponse.json({
        //         success: false,
        //         error: "Missing Fields"
        //     },{status: 401});
        // }

        const Schoolname = CountGreaterThanLetter(schoolname, 25, "Schoolname must be letter less than 25");

        if (Schoolname) {
            return NextResponse.json({success: false, error: Schoolname}, {status:400})
        }

        const Address = CountLessThanLetter(address, 3, "Address must be Greater than 3 charater");
                
        if (Address) {
            return NextResponse.json({success: false, error: Address}, { status: 400 })
        }

        const Phone = PhoneNumberChecking(phone, "Phonenumber must be min 10 charater or max 14 charater");
                
        if (Phone) {
            return NextResponse.json({success: false, error: Phone}, {status: 400})
        }

        const Email = EmailCheking(email,  "Invaild Email Address");
        
        if (Email) {
            return NextResponse.json({success: false, error: Email}, {status: 400})
        }

        const Ownername = CountLessThanLetter(ownername, 3, "Ownername must have greater than to 3 charater")
        
        if (Ownername) {
            return NextResponse.json({success: false, error: Ownername}, {status:400})
        }

        const Classes = NumberGreaterThanLimit(totalclasses, 50, "Totalclasses must be letter less than 50");

        if (Classes) {
            return NextResponse.json({success: false, error: Classes}, {status:400})
        }

        const Teachers = NumberGreaterThanLimit(totalteachers, 50, "Totalteachers must be letter less than 50");

        if (Teachers) {
            return NextResponse.json({success: false, error: Teachers}, {status:400})
        }

        const Students = NumberGreaterThanLimit(totalstudents, 200, "Totalstudents must be letter less than 200");

        if (Students) {
            return NextResponse.json({success: false, error: Students}, {status:400})
        }

        // if (schoolname.length > 25) {
        //     return NextResponse.json({ success: false, error: "Schoolname must be letter less than 25" }, { status: 500 })
        // }

        // if (address.length > 10) {
        //     return NextResponse.json({ success: false, error: "Address must be letter less than 10" }, { status: 500 })
        // }

        // if (phone.length > 10) {
        //     return NextResponse.json({ success: false, error: "Phone must be letter less than 10" }, { status: 500 })
        // }

        // if (email.length > 20) {
        //     return NextResponse.json({ success: false, error: "Email must be letter less than 20" }, { status: 500 })
        // }

        // if (ownername.length < 3) {
        //     return NextResponse.json({ success: false, error: "Ownername must be letter greater than 3" }, { status: 500 })
        // }

        // if (totalclasses.length > 2) {
        //     return NextResponse.json({ success: false, error: "TotalClasses must be letter less than 2" }, { status: 500 })
        // }

        // if (totalteachers.length > 2) {
        //     return NextResponse.json({ success: false, error: "Totalteachers must be letter less than 2" }, { status: 500 })
        // }

        // if (totalstudents.length > 2) {
        //     return NextResponse.json({ success: false, error: "Totalstudents must be letter less than 2" }, { status: 500 })
        // }

        const newSchool = new School({ schoolname, address, phone, email, ownername, directorId, totalclasses, totalteachers, totalstudents, filename });
        await newSchool.save();

        console.log("School created successfully:", newSchool);

        return NextResponse.json({ success: true, message: "Post added successfully", data: newSchool },
            { status: 201 });

    } catch (error) {
        console.error("Error creating student:", error);
        return NextResponse.json({ success: false, error: "Failed to create school" }, { status: 500 }
        ); 
    }
}