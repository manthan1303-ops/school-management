import mongoose, { Schema } from "mongoose";

export interface buildingDetail extends Document {
    roomId: mongoose.Types.ObjectId[];
}

export interface IBuilding extends mongoose.Document {
    schoolId: mongoose.Types.ObjectId;
    BuildingA: buildingDetail[];
    BuildingB: buildingDetail[];
    BuildingC: buildingDetail[];
}


const buildingsSchema = new Schema<buildingDetail>({
    roomId: [{ type: Schema.Types.ObjectId, ref: 'Room', required: true }]
});

const buildingSchema = new Schema<IBuilding>({
    schoolId: { type: Schema.Types.ObjectId, ref: 'School', required: true },
    BuildingA: [buildingsSchema],
    BuildingB: [buildingsSchema],
    BuildingC: [buildingsSchema]
}, {
    timestamps: true
});

export default mongoose.models.Building || mongoose.model("Building", buildingSchema);