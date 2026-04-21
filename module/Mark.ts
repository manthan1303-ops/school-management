import mongoose, { Schema } from "mongoose";

export interface IMark extends Document {
    studentId: mongoose.Types.ObjectId;
    roomId: mongoose.Types.ObjectId;
    gujrati: number;
    hindi: number;
    english: number;
    ss: number;
    science: number;
    math: number;
    total: number;
    percentage: number;
    grade: string;
}

const markSchema = new Schema<IMark>({
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    roomId: { type: Schema.Types.ObjectId, ref: "Room", required: true },
    gujrati: { type: Number, required: true },
    hindi: { type: Number, required: true },
    english: { type: Number, required: true },
    ss: { type: Number, required: true },
    science: { type: Number, required: true },
    math: { type: Number, required: true },
    total: { type: Number, required: true },
    percentage: { type: Number, required: true },
    grade: { type: String, required: true },
},
{ 
    timestamps: true 
});
export default mongoose.models.Mark || mongoose.model("Mark", markSchema);
