import { connectDB } from "@/lib/mongodb";
// import Library from "@/module/library";
import {School} from "@/module";
// import Student from "@/module/student";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest){
    try {
        await connectDB();
        
        const schools = await School.find().select('schoolname');
        return NextResponse.json({success: true, data: schools}, {status:200})
    }catch(error) {
        return NextResponse.json({success: true, error: "Not Data"}, {status:500})
    }
}