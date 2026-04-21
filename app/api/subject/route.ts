import { connectDB } from "@/lib/mongodb";
import {  CountGreaterThanLetter, CountLessThanLetter, NumberGreaterThanLimit } from "@/lib/validation";
import {Subject} from "@/module";
import { url } from "inspector";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectDB();
        const subjects = await Subject.find();

        console.log("Subject fetched successfully:", subjects);
        return NextResponse.json({ success: true, data: subjects }, { status: 200 });
    } 
    catch (error) {
        console.error("Error fetching teachers:", error);
        return NextResponse.json({success: false, error:"Failed to fetch teachers"}, { status: 500 });
    }   
}

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const body = await request.json();
        const { subjectname, code } = body;
        console.log("Received teacher data:", body);

        // if( !subjectname || !code ){
        //     return NextResponse.json({
        //         success: false,
        //         error: "Missing Fields"
        //     },{status: 401});
        // }

        const Subjectn = CountLessThanLetter(subjectname, 3, "Subjectname must be Greater less than 3")

        if (Subjectn) {
            return NextResponse.json({success: false, error: Subjectn}, {status:400})
        }

        const Code = NumberGreaterThanLimit(code, 200, "Code must be number less than 200")

        if (Code) {
            return NextResponse.json({success: false, error: Code}, {status:400})
        }
        
        // if (subjectname.length < 10) {
        //     return NextResponse.json({ success: false, error: "Subjectname must be letter greater than 10" }, { status: 500 })
        // }

        // if (code > 200) {
        //     return NextResponse.json({ success: false, error: "Code must be number greater than equal 200" }, { status: 500 })
        // }

        const newSubject = new Subject({ subjectname, code });
        await newSubject.save();

        console.log("Teacher created successfully:", newSubject);

        return NextResponse.json({ success: true, message: "Teacher added successfully", data: newSubject },
            { status: 201 });
    } 
    catch (error) {
        console.error("Error creating teacher:", error);
        return NextResponse.json({ success: false, error: "Failed to create teacher" }, { status: 500 }
        ); 
    }
}