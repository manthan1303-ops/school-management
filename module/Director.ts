import mongoose, {  } from "mongoose";

export interface IDirector extends mongoose.Document {
    firstname: string;
    lastname: string;
    birth: string;
    age: number;
    gender: string;
    email: string;
    phone: string;
    city: string;
    filename: string;
    url: string;
}

const directorSchema = new mongoose.Schema<IDirector>({
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    birth: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    filename: { type: String },
    url: { type: String }
},
{ 
    timestamps: true 
});

export default mongoose.models.Director || mongoose.model("Director", directorSchema);
