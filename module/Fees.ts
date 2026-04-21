import mongoose, { Schema } from "mongoose";

export interface IFees extends Document {
    studentId: mongoose.Types.ObjectId;
    roomId: mongoose.Schema.Types.ObjectId;
    amount: number;
    lastdate: string;
    status: string;
}

const feesSchema = new Schema<IFees>({
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    roomId: { type: Schema.Types.ObjectId, ref: "Room", required: true },
    amount: { type: Number, required: true },
    lastdate: { type: String, required: true },
    status: { type: String, required: true }
},
{ 
    timestamps: true 
});

export default mongoose.models.Fees || mongoose.model("Fees", feesSchema);
