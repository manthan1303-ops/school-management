import mongoose, { Schema } from "mongoose";

export interface IRoom extends Document{
    schoolId:mongoose.Schema.Types.ObjectId;
    roomname: string;
    teacherId: mongoose.Schema.Types.ObjectId;
    totalstudents: number;
    // studentId: mongoose.Types.ObjectId[];    
}

const roomSchema = new mongoose.Schema<IRoom>({
    schoolId: { type: Schema.Types.ObjectId, ref: "School", required: true },
    roomname: { type: String, required: true },
    teacherId: { type: Schema.Types.ObjectId, ref: 'Teacher', required: true },
    totalstudents: { type: Number, require: true }
    // studentId:  [{type: Schema.Types.ObjectId, ref: 'Student'}],
},
{ 
    timestamps: true 
});

export default mongoose.models.Room || mongoose.model("Room", roomSchema);
