import mongoose, { models, Schema } from "mongoose";
import School from "./School";

export interface IStudent extends Document {
    firstname: string;
    lastname: string;
    age: number;
    birth: string;
    gender: string;
    address: string;
    phone: string;
    schoolId: mongoose.Schema.Types.ObjectId;
    roomId: mongoose.Schema.Types.ObjectId;
    filename: string;
    url: string;
} 

const studentSchema = new Schema<IStudent>({
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    age: { type: Number, required: true },
    birth: { type: String, required: true },
    gender: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    schoolId: { type: Schema.Types.ObjectId, ref: "School", required: true },
    roomId: { type: Schema.Types.ObjectId, ref: "Room", required: true },
    filename: { type: String },
    url: { type: String }

},
{ 
    timestamps: true 
});

export default mongoose.models.Student || mongoose.model("Student", studentSchema);
