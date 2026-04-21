import { connectDB } from "@/lib/mongodb";
// import Library from "@/module/library";
// import School from "@/module/school";
// import Student from "@/module/student";
import {Subject} from "@/module";
// import Student from "@/module/student";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest){
    try {
        await connectDB();
        
        const subjects = await Subject.find().select('subjectname');
        return NextResponse.json({success: true, data: subjects}, {status:200})
    }catch(error) {
        return NextResponse.json({success: true, error: "Not Data"}, {status:500})
    }
}