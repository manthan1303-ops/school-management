import { connectDB } from "@/lib/mongodb";
import { CountLessThanLetter, DateGreaterthanLimit, EmailCheking, NumberGreaterThanLimit, PhoneNumberChecking } from "@/lib/validation";
import {Employee} from "@/module";
import {Salary} from "@/module";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;
        await connectDB();
        const employee = await Employee.findById(id);

        if (!employee) {
            return NextResponse.json({ success: false, error: "Employee  not found" }, { status: 404 });
        }
        console.log("Employee fetched successfully:", employee);
        return NextResponse.json({ success: true, data: employee }, { status: 200 });

    } catch (error) {
        console.error("Error fetching employee:", error);
        return NextResponse.json({ success: false, error: "Failed to fetch employee" }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const body = await request.json();
        const { firstname, lastname, birth, age, gender, city, email, phone, role, salary, hireDate, filename } = body;
        console.log("Received employee data for update:", body);

        const Name = CountLessThanLetter(firstname && lastname, 3, "Firstname or Lastname must be grater than 3 letters");
        const Birth = NumberGreaterThanLimit(birth, 10, "Birthdate must be less than 10 letters");
        // const Age = NumberGreaterThanLimit()

        const updatedEmployee = await Employee.findByIdAndUpdate(
            params.id,
            { firstname, lastname, birth, age, gender, city, email, phone, role, salary, hireDate, filename },
            { new: true }
        );

        if (!updatedEmployee) {
            return NextResponse.json({ success: false, error: "Employee not found" }, { status: 404 });
        }

        console.log("Employee updated successfully:", updatedEmployee);
        return NextResponse.json({ success: true, message: "Employee updated successfully", data: updatedEmployee },
            { status: 200 });

    } catch (error) {
        console.error("Error updating employee:", error);
        return NextResponse.json({ success: false, error: "Failed to update employee" }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const {id} = await params;
        await connectDB();

        const prevSalary = await Salary.findOne({ employeeId: id });
        if (prevSalary) {
            return NextResponse.json({ success: false, error: "EmployeeId using in salary Data" });
        }

        const deletedEmployee = await Employee.findByIdAndDelete(id);
        // if (!deletedEmployee) {
        //     return NextResponse.json({ success: false, error: "Employee not found" }, { status: 404 });
        // }

        console.log("Employee deleted successfully:", deletedEmployee);
        return NextResponse.json({ success: true, message: "Employee deleted successfully" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting employee:", error);
        return NextResponse.json({ success: false, error: "Failed to delete employee" }, { status: 500 });
    }
}   
