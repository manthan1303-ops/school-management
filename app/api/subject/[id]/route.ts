import { connectDB } from "@/lib/mongodb";
import { CountGreaterThanLetter, CountLessThanLetter, NumberGreaterThanLimit } from "@/lib/validation";
import {Mark} from "@/module";
import {Subject} from "@/module";
import {Teacher} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const subject = await Subject.findById(params.id);
        if (!subject) {
            return NextResponse.json({ success: false, error: "Subject not found" }, { status: 404 });
        }
        console.log("Subject fetched successfully:", subject);
        return NextResponse.json({ success: true, data: subject }, { status: 200 });
    } catch (error) {
        console.error("Error fetching subject:", error);
        return NextResponse.json({ success: false, error: "Failed to fetch subject" }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const body = await request.json();
        const { subjectname, code } = body;
        console.log("Received subject data for update:", body);

        const Subjectn = CountLessThanLetter(subjectname, 3, "Subjectname must be letter greater than 3")
        
        if (Subjectn) {
            return NextResponse.json({success: false, error: Subjectn}, {status:400})
        }

        const Code = NumberGreaterThanLimit(code, 200, "Code must be number less than 200")

        if (Code) {
            return NextResponse.json({success: false, error: Code}, {status:400})
        }

        // if (subjectname < 10) {
        //     return NextResponse.json({ success: false, error: "Subjectname must be letter greater than 10" }, { status: 500 })
        // }
        
        // if (code > 200) {
        //     return NextResponse.json({ success: false, error: "Code must be number greater than equal 200" }, { status: 500 })
        // }
    
        const updatedSubject = await Subject.findByIdAndUpdate(
            params.id,
            { subjectname, code },
            { new: true }
        );

        if (!updatedSubject) {
            return NextResponse.json({ success: false, error: "Subject not found" }, { status: 404 });
        }
        console.log("Subject updated successfully:", updatedSubject);
        return NextResponse.json({ success: true, message: "Subject updated successfully", data: updatedSubject },
            { status: 200 });
    } catch (error) {
        console.error("Error updating subject:", error);
        return NextResponse.json({ success: false, error: "Failed to update subject" }, { status: 500 });
    }
}

 export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
        try {
            await connectDB();            
            
            const prevMark = await Mark.findOne({subjectId: params.id});
            if (prevMark) {
                return NextResponse.json({ success: false, error: "SubjectId using in mark data"});                
            }
            
            const prevTeacher = await Teacher.findOne({subjectId: params.id});
            if (prevTeacher) {
                return NextResponse.json({ success: false, error: "Subject using in mark data"});                
            }
            
            const deletedSubject = await Subject.findByIdAndDelete(params.id);
            if (!deletedSubject) {
                return NextResponse.json({ success: false, error: "Subject not found" }, { status: 404 });
            }

            console.log("Subject deleted successfully:", deletedSubject);
            return NextResponse.json({ success: true, message: "Subject deleted successfully" }, { status: 200 });
        } catch (error) {
            console.error("Error deleting subject:", error);
            return NextResponse.json({ success: false, error: "Failed to delete subject" }, { status: 500 });
        }
    } 
