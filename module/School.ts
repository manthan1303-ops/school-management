import mongoose, { Schema } from "mongoose";

export interface ISchool {
    schoolname: string;
    address: string;
    phone: string;
    email: string;
    ownername: string;
    directorId: mongoose.Schema.Types.ObjectId;
    totalteachers: number;
    totalstudents: number;
    totalclasses: number;
    filename: string
    url: string;
}

const schoolSchema = new Schema<ISchool>({
    schoolname: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    ownername: { type: String, required: true },
    directorId: { type: Schema.Types.ObjectId, ref: "Director", required: true },
    totalteachers: { type: Number, required: true },
    totalstudents: { type: Number, required: true },
    totalclasses: { type: Number, required: true },
    filename: { type: String, required: true },
    url: { type: String }
},
{ 
    timestamps: true 
});

export default mongoose.models.School || mongoose.model("School", schoolSchema);