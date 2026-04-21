import mongoose from "mongoose";
import { Schema } from "mongoose";
import { StringDecoder } from "string_decoder";

export interface IEmployee extends Document{
    firstname: string;
    lastname: string;
    birth: string;
    age: number;
    gender: string;
    city: string;
    email: string;
    phone: string;
    role: string;
    salary: number;
    hireDate: string;
    filename: string;
    url: string;
}

const employeeSchema = new Schema<IEmployee>({
    firstname: { type: String },
    lastname: { type: String },
    birth: { type: String },
    age: { type: Number },
    gender: { type: String },    
    city: { type: String },
    email: { type: String },
    phone: { type: String },
    role: { type: String },
    salary: { type: Number },
    hireDate: { type: String },
    filename: { type: String },
    url: { type: String }
},
{ 
    timestamps: true 
});

export default mongoose.models.Employee || mongoose.model("Employee", employeeSchema);
