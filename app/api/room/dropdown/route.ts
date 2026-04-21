import { connectDB } from "@/lib/mongodb";
import {Room} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest){
    try {
        await connectDB();
        
        const rooms = await Room.find().select('roomname');
        return NextResponse.json({success: true, data: rooms }, {status:200})
    }catch(error) {
        return NextResponse.json({success: true, error: "Not Data"}, {status:500})
    }
}