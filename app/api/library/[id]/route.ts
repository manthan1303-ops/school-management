import { connectDB } from "@/lib/mongodb";
import { CountLessThanLetter, NumberLessThanLimit } from "@/lib/validation";
import {Library} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;

        await connectDB();
        const library = await Library.findById(id).populate('schoolId', 'schoolname');

        if (!library) {
                return NextResponse.json({ success: false, error: "Library not found" }, { status: 404 });
            }
            console.log("Library fetched successfully:", library);
            return NextResponse.json({ success: true, data: library }, { status: 200 });

        } catch (error) {
            console.error("Error fetching library:", error);
            return NextResponse.json({ success: false, error: "Failed to fetch library" }, { status: 500 });
    }
}

export async function PUT (request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const body = await request.json();
        const { schoolId, bookname, bookcode, filename } = body;
        console.log("Received library data for update:", body);
        
        const Book = CountLessThanLetter(bookname, 3, "Bookname must be greater than 3 charater");
        
        if (Book) {
            return NextResponse.json({success: false, error: Book}, { status: 400 });
        }
        
        const Code = NumberLessThanLimit(bookcode, 1, "Code must be number Graeter than 1");
        
        if (Code) {
            return NextResponse.json({success: false, error: Code}, {status:400});
        }

        const updatedLibrary = await Library.findByIdAndUpdate(
            params.id,
            { schoolId, bookname, bookcode, filename },
            { new: true }
        );

        if (!updatedLibrary) {
            return NextResponse.json({ success: false, error: "Library not found" }, { status: 404 });
        }

        console.log("Library updated successfully:", updatedLibrary);
        return NextResponse.json({ success: true, message: "Library updated successfully", data: updatedLibrary },
            { status: 200 });

    } catch (error) {
        console.error("Error updating library:", error);
        return NextResponse.json({ success: false, error: "Failed to update library" }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const deletedLibrary = await Library.findByIdAndDelete(params.id);

        if (!deletedLibrary) {
            return NextResponse.json({ success: false, error: "Library not found" }, { status: 404 });
        }

        console.log("Library deleted successfully:", deletedLibrary);
        return NextResponse.json({ success: true, message: "Library data deleted successfully", data: deletedLibrary }, { status: 200 });
    } catch (error) {
        console.error("Error deleting Library data:", error);
        return NextResponse.json({ success: false, error: "Failed to delete library" }, { status: 500 });
    }
}   
