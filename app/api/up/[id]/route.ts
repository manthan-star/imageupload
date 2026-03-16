import { connectDB } from "@/lib/mongodb";
import Upload from "@/model/upload";
import { error } from "console";
import { NextResponse } from "next/server";

export async function GET(request: Request, { params }: { params: {id:string}}){
    try{
        const {id} = await params;

        await connectDB();
        const uploads = await Upload.findById(id);

        if (!uploads) {
            return NextResponse.json({success: false, error: "Uplaod data not found"});
        }
        return NextResponse.json({success: true, data: uploads}, {status:200});
    } catch (error) {
        return NextResponse.json({success: false, error: "Upload data not found"}, {status:500});
    }
}


export async function PUT(request: Request, { params }: { params: {id:string}}){
    try {
        await connectDB();
        const body = await request.json();
        console.log(body);
        const { username, phone, filename, url } = body;

        const upadateUpload = await Upload.findByIdAndUpdate(
            params.id,
            { username, phone, filename, url },
            { new: true}
        );

        if (!upadateUpload) {
            return NextResponse.json({success: false, error: "Upload data not found"}, {status:404});
        }
        return NextResponse.json({success: true, data: upadateUpload}, {status:200});

    } catch (error) {
        return NextResponse.json({success: false, error: "Upload data not add in database"});
    }
}


export async function DELETE(request: Request, { params }: { params: {id:string}}) {
    try {
        await connectDB();

        const deleteUpload = await Upload.findByIdAndDelete(params.id);
        if (!deleteUpload) {
            return NextResponse.json({success: false, error: "Upload data Id not found"}, {status:404});
        }

        return NextResponse.json({success: true, data: deleteUpload}, {status:200});
    } catch (error) {
        return NextResponse.json({success: false, error: "Not found data"},{status:500})
    }
}