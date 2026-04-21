import mongoose from "mongoose";
import { Schema } from "mongoose";

export interface IUser extends Document {
    username: string;
    email: string;
    password: string;
    schoolId: mongoose.Schema.Types.ObjectId;
    filename?: string;
    url?: string;
}

const userSchema = new Schema<IUser>({
    username: { type: String, required: true },
    email: {type: String, require: true },
    password: { type: String, require: true},
    schoolId: { type: Schema.Types.ObjectId, ref: "School" },
    filename: { type: String },
    url: { type: String }
},
{ 
    timestamps: true 
});

// const User = mongoose.models.User || mongoose.model("User", userSchema);
// export default User;

export default mongoose.models.User || mongoose.model("User",userSchema);