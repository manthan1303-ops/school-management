import { connectDB } from "@/lib/mongodb";
import Building from "@/module/Building";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: { id: string }}){
    try{
        const { id } = await params;
        
        await connectDB();
        const building = await Building.findById(id);

        if (!building) {
            return NextResponse.json({ success: false, error: "Building not found" }, { status: 404 });
        }
        console.log("Building fetch successfully", building)
        return NextResponse.json({ success: true, data: building }, { status: 200 });

        } catch (error) {
            console.error("Error fetching class:", error);
            return NextResponse.json({ success: false, error: "Failed to fetch building" }, { status: 500 });
    }
}

export async function PUT(request: NextRequest, { params }:  { params: { id: string }}){
    try {
        await connectDB();
        const body = await request.json();

        const { schoolId, BuildingA, BuildingB, BuildingC } = body;
        console.log("Received Building data for update: ", body);

        const updatedBuilding = await Building.findByIdAndUpdate(
            params.id,
            { schoolId, BuildingA, BuildingB, BuildingC },
            { new: true }
        );

        if (!updatedBuilding) {
            return NextResponse.json({ success: false, error: "Building not found" }, { status: 404 });
        }
        console.log("Building updated successfully:", updatedBuilding);
        return NextResponse.json({ success: true, message: "Building updated successfully", data: updatedBuilding },
            { status: 200 });

    } catch (error) {
        console.error("Error updating building:", error);
        return NextResponse.json({ success: false, error: "Failed to update building" }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
    try { 
        const { id } = await params;      
        await connectDB();
        const deletedBuilding = await Building.findByIdAndDelete(id);

        if (!deletedBuilding) {
            return NextResponse.json({ success: false, error: "Building not found" }, { status: 404 });
        }

        console.log("Building deleted successfully:", deletedBuilding);
        return NextResponse.json({ success: true, message: "Building deleted successfully" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting building:", error);
        return NextResponse.json({ success: false, error: "Failed to delete building" }, { status: 500 });
    }
}   
