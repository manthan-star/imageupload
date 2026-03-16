import mongoose, { Schema } from "mongoose";

export interface Iupload extends Document {
    username: string;
    phone: string;
    filename: string;
    url: string;
}

const uploadSchema = new Schema<Iupload>(
    {
        username: { type: String, require: true},
        phone: { type: String, require: true },
        filename: { type: String, required: true },
        url: { type: String, required: true }
    },
    {
        timestamps: true
    }
);

const Upload = mongoose.models.Upload || mongoose.model("Upload", uploadSchema);
export default Upload;