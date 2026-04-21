import { connectDB } from "@/lib/mongodb";
import {Teacher} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectDB();
        const teachers = await Teacher.find().select('name');  

        console.log("Teachers fetched successfully:", teachers);
        return NextResponse.json({ success: true, data: teachers }, { status: 200 });
    } 
    catch (error) {
        console.error("Error fetching teachers:", error);
        return NextResponse.json({success: false, error:"Failed to fetch teachers"}, { status: 500 });
    }   
}