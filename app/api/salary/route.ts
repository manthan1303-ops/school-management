import { connectDB } from "@/lib/mongodb";
import { NumberGreaterThanLimit, StatusType } from "@/lib/validation";
import {Salary} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET (request: NextRequest) {
    try{
        await connectDB();
        const salary = await Salary.find().populate('employeeId', 'firstname lastname');

        console.log("Salary Data Fetch Successfully", salary);
        return NextResponse.json({ success: true, data: salary }, { status: 200});
    }
    catch(error) {
        console.log("Error fetchig in salary data", error);
        return NextResponse.json({ success: false, error: "faild to fetch salary data"}, { status: 500});
    }
}

export async function POST(request: NextRequest) {
    try{
        await connectDB();
        const body = await request.json();
        const { employeeId, salary, status } = body;
        console.log("Received Salary data: ", body);

        if( !employeeId || !salary || !status ){
            return NextResponse.json({
                success: false,
                error: "Missing Fields"
            },{status: 401});
        }

        const Salarys = NumberGreaterThanLimit(salary, 100000, "Salary must be number less than 100000");

        if (Salarys) {
            return NextResponse.json({success: false, error: Salarys}, {status:400})
        }

        const Status = StatusType(status, "Status must be equal to Paid or Peendding");

        if (Status) {
            return NextResponse.json({success: false, error: Status}, {status:400})
        }

        // if (salary.length > 5) {
        //     return NextResponse.json({ success: false, error: "Salary must be letter number less 5"})
        // }

        // if  (status.length > 7) {
        //     return NextResponse.json({ success: false, error: "Status must be letter less than 7"})
        // }

        const newSalary = new Salary({ employeeId, salary, status });
        await newSalary.save();

        console.log("Salary saved successfully", newSalary);

        return NextResponse.json({ success: true, message: "Salary data added successfully", data: newSalary }, { status: 201 });

    } catch (error) {
        console.log("Error saving salary data:", error);
        return NextResponse.json({ success: false, error:"Failed to create Salary data"}, { status: 500 });
    }
}