import { connectDB } from "@/lib/mongodb";
import { CountGreaterThanLetter, NumberGreaterThanLimit } from "@/lib/validation";
import {Mark} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;

        await connectDB();
        const mark = await Mark.findById(id);

        if (!mark) {
            return NextResponse.json({ success: false, error: "Mark not found" }, { status: 404 });
        }
        console.log("Mark fetched successfully:", mark);
        return NextResponse.json({ success: true, data: mark }, { status: 200 });

    } catch (error) {
        console.error("Error fetching mark:", error);
        return NextResponse.json({ success: false, error: "Failed to fetch mark" }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const body = await request.json();
        const { studentId, roomId, gujrati, hindi, english, ss, science, math, total, percentage, grade } = body;
        console.log("Received mark data for update:", body);

        const guj = NumberGreaterThanLimit(gujrati, 100, "gujrati must be mark less than 100");

        if (guj) {
            return NextResponse.json({ success: false, error: guj }, { status: 400 })
        }

        const hin = NumberGreaterThanLimit(hindi, 100, "hindi must be mark less than 100");

        if (hin) {
            return NextResponse.json({ success: false, error: hin }, { status: 400 })
        }

        const eng = NumberGreaterThanLimit(english, 100, "english must be mark less than 100");

        if (eng) {
            return NextResponse.json({ success: false, error: eng }, { status: 400 })
        }

        const scs = NumberGreaterThanLimit(ss, 100, "social science must be mark less than 100");

        if (scs) {
            return NextResponse.json({ success: false, error: scs }, { status: 400 })
        }

        const sci = NumberGreaterThanLimit(science, 100, "science must be mark less than 100");

        if (sci) {
            return NextResponse.json({ success: false, error: sci }, { status: 400 })
        }
        
        const max = NumberGreaterThanLimit(math, 100, "math must be mark less than 100");

        if (max) {
            return NextResponse.json({ success: false, error: max }, { status: 400 })
        }

        const Grade = CountGreaterThanLetter(grade, 3, "Grade must be letter less than 3");

        if (Grade) {
            return NextResponse.json({ success: false, error: Grade }, { status: 400 })
        }

        const totalmark = Number(body.gujrati) + Number(body.hindi) + Number(body.english) + Number(body.ss) + Number(body.science) + Number(body.math);
        
        const perce = (totalmark/600)*100

        let grades: string;

        if (perce >= 90) {
            grades = 'A+'; 
        } else if (perce >= 80) {
            grades = 'A';
        } else if (perce >= 70) {
            grades = 'B';
        } else if (perce >= 60) {
            grades = 'C'
        } else if (perce > 50) {
            grades = 'D';
        } else {
            grades ='F';
        }

        const updatedMark = await Mark.findByIdAndUpdate(
            params.id,
            { studentId, roomId, gujrati, hindi, english, ss, science, math, total: totalmark, percentage: perce, grade: grades },
            { new: true }
        );

        if (!updatedMark) {
            return NextResponse.json({ success: false, error: "Mark not found" }, { status: 404 });
        }

        console.log("Mark updated successfully:", updatedMark);
        return NextResponse.json({ success: true, message: "Mark updated successfully", data: updatedMark },
            { status: 200 });

    } catch (error) {
        console.error("Error updating mark:", error);
        return NextResponse.json({ success: false, error: "Failed to update mark" }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;

        await connectDB();
        const mark = await Mark.findByIdAndDelete(id);

        if (!mark) {
            return NextResponse.json({ success: false, error: "Mark not found" }, { status: 404 });
        }

        console.log("Mark deleted successfully:", mark);
        return NextResponse.json({ success: true, message: "Mark deleted successfully" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting mark:", error);
        return NextResponse.json({ success: false, error: "Failed to delete mark" }, { status: 500 });
    }
}   
