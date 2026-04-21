import mongoose, { Schema } from "mongoose";

export interface ISalary extends Document {
    employeeId: mongoose.Types.ObjectId;
    salary: number;
    status: string;
}

const salarySchema = new Schema<ISalary>({
    employeeId: { type: Schema.Types.ObjectId, ref: 'Employee', required: true },
    salary: { type: Number, required: true },
    status: { type: String, required: true },
},
{ 
    timestamps: true 
});
export default mongoose.models.Salary || mongoose.model("Salary", salarySchema);
