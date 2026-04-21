import { connectDB } from "@/lib/mongodb";
import Building from "@/module/Building";
import { NextRequest, NextResponse } from "next/server";

export async function GET (request: NextRequest) {
    try{
        await connectDB();
        const building = await Building.find()
        .populate('schoolId', 'schoolname')
        .populate('classId','roomname')                                                                                                                                                                                                                                   

        console.log("Building Data Fetch Successfully", building);
        return NextResponse.json({ success: true, data: building }, { status: 200});
    }
    catch(error: any) {
        console.log("Error fetchig in building data", error);
        return NextResponse.json({ success: false, error: "faild to fetch building data"}, { status: 500});
    }
}

export async function POST(request: NextRequest) {
    try{
        await connectDB();
        const body = await request.json();
        const { schoolId, BuildingA, BuildingB, BuildingC } = body;
        console.log("Received Building data: ", body);

        if ( !schoolId || !BuildingA || !BuildingB || !BuildingC){
            return NextResponse.json({
                success: false,
                error: "Missing Field"
            }, { status: 401 })
        }

        const newBuilding = new Building({ schoolId, BuildingA, BuildingB, BuildingC });
        await newBuilding.save();

        console.log("Building saved successfully", newBuilding);

        return NextResponse.json({ success: true, message: "Building data added successfully", data: newBuilding }, { status: 201 });

    } catch (error) {
        console.log("Error saving building data:", error);
        return NextResponse.json({ success: false, error:"Failed to create Building data"}, { status: 500 });
    }
}