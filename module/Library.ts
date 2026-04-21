import mongoose, { Schema } from "mongoose";

export interface ILibrary extends Document {
    schoolId:mongoose.Schema.Types.ObjectId;
    bookname: string;
    bookcode: number;
    filename: string;
    url: string;
}

const librarySchema = new Schema<ILibrary>({
    schoolId: { type: Schema.Types.ObjectId, ref: "School", required: true },
    bookname: { type: String, required: true},
    bookcode: { type: Number, required: true},
    filename: { type: String },
    url: { type: String }
},
{
    timestamps: true
});
export default mongoose.models.Library || mongoose.model("Library", librarySchema);
