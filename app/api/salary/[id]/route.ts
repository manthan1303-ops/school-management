import { connectDB } from "@/lib/mongodb";
import { NumberGreaterThanLimit, StatusType } from "@/lib/validation";
import {Salary} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: { id: String } }) {
    try {
        const { id } = await params;

        await connectDB();
        const salary = await Salary.findById(id);

        if (!salary) {
            return NextResponse.json({ success: false, error: "Salary Data not found" }, { status: 404 });
        }

        console.log("Salary data fetch Successfully: ", salary);
        return NextResponse.json({ success: true, data: salary }, { status: 200 });
    } catch (error) {
        console.log("Error fetching salary data: ", error);
        return NextResponse.json({ success: false, massage: "failed to fatch salary data" });
    }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const body = await request.json();
        const { employeeId, salary, status } = body;

        console.log("Received salary data for update:", body);

        const Salarys = NumberGreaterThanLimit(salary, 100000, "Salary must be number less than 100000");

        if (Salarys) {
            return NextResponse.json({ success: false, error: Salarys }, { status: 400 })
        }

        const Status = StatusType(status, "Status must be equal to Paid or Pendding");

        if (Status) {
            return NextResponse.json({ success: false, error: Status }, { status: 400 })
        }

        // if (salary.length > 5) {
        //     return NextResponse.json({ success: false, error: "Salary must be letter number less 5"})
        // }

        // if  (status.length > 7) {
        //     return NextResponse.json({ success: false, error: "Status must be letter less than 7"})
        // }

        const updatedSalary = await Salary.findByIdAndUpdate(
            params.id,
            { employeeId, salary, status },
            { new: true }
        );
        if (!updatedSalary) {
            return NextResponse.json({ success: false, error: "Salary not found" }, { status: 404 });
        }

        console.log("Salary updated successfully:", updatedSalary);
        return NextResponse.json({ success: true, message: "Salary updated successfully", data: updatedSalary },
            { status: 200 });
    }
    catch (error) {
        console.error("Error updating salary:", error);
        return NextResponse.json({ success: false, error: "Failed to update salary" }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;
        await connectDB();
        const deletedSalary = await Salary.findByIdAndDelete(id);

        if (!deletedSalary) {
            return NextResponse.json({ success: false, error: "Salary not found" }, { status: 404 });
        }
        console.log("Salary deleted successfully:", deletedSalary);
        return NextResponse.json({ success: true, message: "Salary deleted successfully" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting salary:", error);
        return NextResponse.json({ success: false, error: "Failed to delete salary" }, { status: 500 });
    }
}