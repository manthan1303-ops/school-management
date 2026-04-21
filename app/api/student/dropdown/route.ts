import { connectDB } from "@/lib/mongodb";
// import Library from "@/module/library";
// import School from "@/module/school";
import {Student} from "@/module";
// import Student from "@/module/student";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest){
    try {
        await connectDB();
        
        const students = await Student.find().select('firstname lastname');
        return NextResponse.json({success: true, data: students}, {status:200})
    }catch(error) {
        return NextResponse.json({success: true, error: "Not Data"}, {status:500})
    }
}