import mongoose, { Schema } from "mongoose";

export interface ITeacher extends Document {
    firstname: string;
    lastname: string;
    age: number;
    birth: string;
    gender: string;
    address: string;
    phone: string;
    eduction: string;
    subjectId: mongoose.Schema.Types.ObjectId;
    schoolId?: mongoose.Schema.Types.ObjectId;
    filename: string;
    url: string;
}

const teacherSchema = new Schema<ITeacher>({
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    age: { type: Number, required: true },
    birth: { type: String, required: true },
    gender: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    eduction: { type: String, require: true },
    schoolId: { type: Schema.Types.ObjectId, ref: "School", required: true },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
    filename: { type: String },
    url: { type: String }
},
    {
        timestamps: true
    });

export default mongoose.models.Teacher || mongoose.model("Teacher", teacherSchema);