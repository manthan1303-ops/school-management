import { connectDB } from "@/lib/mongodb";
import {Fees} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;

        await connectDB();
        const fees = await Fees.findById(id);

        if (!fees) {
                return NextResponse.json({ success: false, error: "Fees not found" }, { status: 404 });
            }
            console.log("Fees fetched successfully:", fees);
            return NextResponse.json({ success: true, data: fees }, { status: 200 });

        } catch (error) {
            console.error("Error fetching fees:", error);
            return NextResponse.json({ success: false, error: "Failed to fetch fees" }, { status: 500 });
    }
}

export async function PUT (request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const body = await request.json();
        const { studentId, roomId, amount, lastdate, status } = body;
        console.log("Received fees data for update:", body);

        if (amount.length > 5) {
            return NextResponse.json({
                success: false,
                error: "Amount must be letter less than 5"
            }, { status: 500 })
        }

         if (lastdate.length > 11) {
            return NextResponse.json({
                success: false,
                error: "Lastdate must be letter less than 11"
            }, { status: 500 })
        }

         if (status != "Paid" && status != "Pendding") {
            return NextResponse.json({
                success: false,
                error: "Status must be Paid Or Pendding" 
            }, { status: 500 })
        }

        const updatedFees = await Fees.findByIdAndUpdate(
            params.id,
            { studentId, roomId, amount, lastdate, status },
            { new: true }
        );

        if (!updatedFees) {
            return NextResponse.json({ success: false, error: "Fees not found" }, { status: 404 });
        }

        console.log("Fees updated successfully:", updatedFees);
        return NextResponse.json({ success: true, message: "Fees updated successfully", data: updatedFees },
            { status: 200 });

    } catch (error) {
        console.error("Error updating fees:", error);
        return NextResponse.json({ success: false, error: "Failed to update fees" }, { status: 500 });
    }
}

    export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
        try {
            await connectDB();
            const deletedFees = await Fees.findByIdAndDelete(params.id);

            if (!deletedFees) {
                return NextResponse.json({ success: false, error: "Fees not found" }, { status: 404 });
            }

            console.log("Fees deleted successfully:", deletedFees);
            return NextResponse.json({ success: true, message: "Fees deleted successfully", data: deletedFees }, { status: 200 });
        } catch (error) {
            console.error("Error deleting fees:", error);
            return NextResponse.json({ success: false, error: "Failed to delete fees" }, { status: 500 });
        }
    }   
