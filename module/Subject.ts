import mongoose, { Schema } from "mongoose";

export interface ISubject extends Document {
    subjectname: string;
    code: string;
    

}

const subjectSchema = new Schema<ISubject>({
    subjectname: { type: String, required: true },
    code: { type: String, required: true },
},
{ 
    timestamps: true 
});

export default mongoose.models.Subject || mongoose.model("Subject", subjectSchema);