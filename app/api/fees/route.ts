import { connectDB } from "@/lib/mongodb";
import { DateGreaterthanLimit, NumberGreaterThanLimit, StatusType } from "@/lib/validation";
import {Fees} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectDB();
        const fees = await Fees.find().populate('studentId', 'firstname lastname').populate('roomId', 'roomname');
        console.log("Fees fetched successfully:", fees);
        return NextResponse.json({ success: true, data: fees }, { status: 200 });
    } catch (error) {
        console.error("Error fetching fees:", error);
        return NextResponse.json({success: false, error:"Failed to fetch fees"}, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const body = await request.json();
        const { studentId, roomId, amount, lastdate, status } = body;
        console.log("Received fees data:", body);

        if (!studentId || !amount || !lastdate || !status) {
            return NextResponse.json({
                success: false,
                error: "Missisg Fields"
            }, { status: 401 })
        }

        const Amount = NumberGreaterThanLimit(amount, 20000, "Amount must be letter less than 20000");

        if (Amount) {
            return NextResponse.json({success: false, error: Amount}, {status:400})
        }

        const LastDate = DateGreaterthanLimit(lastdate, 10, "Lastdate must be letter less than 10");

        if (LastDate) {
            return NextResponse.json({success: false, error: LastDate}, {status:400})
        }

        const Status = StatusType(status, "Status must be Paid Or Pendding");

        if (Status) {
            return NextResponse.json({success: false, error: Status}, {status:400})
        }

        // if (amount > 100000) {
        //     return NextResponse.json({
        //         success: false,
        //         error: "Amount must be letter less than 5"
        //     }, { status: 500 })
        // }

        // if (lastdate.length > 10) {
        //     return NextResponse.json({
        //         success: false,
        //         error: "Lastdate must be letter less than 10"
        //     }, { status: 500 })
        // }

        // if (status != "Paid" && status != "Pendding") {
        //     return NextResponse.json({
        //         success: false,
        //         error: "Status must be Paid Or Pendding"
        //     }, { status: 500 })
        // }

        const newFees = new Fees({ studentId, roomId, amount, lastdate, status });
        await newFees.save();

        console.log("Fees created successfully:", newFees);

        return NextResponse.json({ success: true, message: "Post added successfully", data: newFees },
            { status: 201 });

    } catch (error) {
        console.error("Error creating student:", error);
        return NextResponse.json({ success: false, error: "Failed to create fees" }, { status: 500 }
        ); 
    }
}