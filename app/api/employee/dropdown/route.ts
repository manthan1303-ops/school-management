import { connectDB } from "@/lib/mongodb";
import {Employee} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectDB();
        const employee = await Employee.find().select('firstname lastname');
        console.log("Employee fetched successfully:", employee);
        return NextResponse.json({ success: true, data: employee }, { status: 200 });
    } catch (error) {
        console.error("Error fetching employee:", error);
        return NextResponse.json({success: false, error:"Failed to fetch employee"}, { status: 500 });
    }
}