import { connectDB } from "@/lib/mongodb";
import Upload from "@/model/upload";
import { NextResponse } from "next/server";

export async function GET(request: Request){
    try {
        await connectDB();
        const Uploads = await Upload.find();
        console.log("Data", Uploads);
        return NextResponse.json({success:true, data:Uploads}, {status:200})
    } catch (error) {
        return NextResponse.json({success: false, error:"What is problem"}, {status:500})
    }
}

export async function POST(request: Request){
    try{
        await connectDB();
        const body = await request.json();
        // console.log({body});
        const { username, phone, filename, url } = body;
        // console.log("Received upload data", body);

        const newUpload = new Upload({ username, phone, filename, url });
        await newUpload.save();

        // console.log("upload Create Successfull");

        return NextResponse.json({success: true, message: "Post added successfull", data: newUpload}, {status:201});
    }
    catch (error) {
        console.log("Error Creating upload: ", error);
        return NextResponse.json({success: false, error: "Faile to Create upload"}, {status:500});
    }
}