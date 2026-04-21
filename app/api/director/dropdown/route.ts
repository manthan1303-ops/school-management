import { connectDB } from "@/lib/mongodb";
import {Director} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest){
    try {
        await connectDB();
        
        const directors = await Director.find().select('firstname lastname');
        return NextResponse.json({success: true, data: directors }, {status:200})
    }catch(error) {
        return NextResponse.json({success: true, error: "Not Data"}, {status:500})
    }
}