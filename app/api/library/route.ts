import { connectDB } from "@/lib/mongodb";
import { CountLessThanLetter, NumberGreaterThanLimit, NumberLessThanLimit } from "@/lib/validation";
import {Library} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest){
    try{
        await connectDB();
        const Librarys = await Library.find().populate('schoolId', 'schoolname');
        console.log("Library fetched successfully:", Librarys);
        return NextResponse.json({success: true, data: Librarys}, {status:200});
    } catch (error) {
        return NextResponse.json({success: false, error: "Error fetching library:"}, {status:500} )
    }
}

export async function POST(request: NextRequest){
    try {   
        await connectDB();
        const body = await request.json();
        const { schoolId, bookname, bookcode, filename } = body;
        // console.log("Received library Data", body);  
        // if (!schoolId || !bookname || !bookcode ) {
        //     return NextResponse.json({success: false, error:"Missing Fields"}, { status: 401 })
        // }

        const Book = CountLessThanLetter(bookname, 3, "Bookname must be greater than 3 charater");

        if (Book) {
            return NextResponse.json({success: false, error: Book}, { status: 400 });
        }

        const Code = NumberLessThanLimit(bookcode, 1, "Code must be number Graeter than 1");

        if (Code) {
            return NextResponse.json({success: false, error: Code}, {status:400});
        }

        const newLibrary = new Library({ schoolId, bookname, bookcode, filename });
        await newLibrary.save();

        console.log("Library Create Successfull");

        return NextResponse.json({success: true, message: "Post added successfull", data: newLibrary}, {status:201});
    }
    catch (error) {
        console.log("Error Creating Library: ", error);
        return NextResponse.json({success: false, error: "Faile to Create Library"}, {status:500});
    }
}