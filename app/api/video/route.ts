import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs, { writeFile } from "fs/promises";
import { Buffer } from "buffer";


// function getFileTypeByExtension(filename:string) {
//   const ext = path.extname(filename).toLowerCase();
//   return ext; // e.g., ".png", ".jpg", ".pdf"
// }

export async function POST(request: Request) {
  try {

    // Get FormData request
    const formData = await request.formData();
    const file = formData.get("video") as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: "No video uploaded" }, { status: 400 });
    }

    // const fileExt = getFileTypeByExtension(file.name);
    // console.log(fileExt);

    // if (fileExt != '.jpg' && fileExt != '.png') {
    //   return NextResponse.json({success: false, error: "Image type not png or "}, {status:400})
    // }
    // Create directory
    const uploadDir = path.join(process.cwd(), "public", "videos");
    await fs.mkdir(uploadDir, { recursive: true });

    // Generate unique file name
    const fileName = `${Date.now()}-${file.name}`;
    const filePath = path.join(uploadDir, fileName);
    
    // Convert file to buffer and write to disk
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    await fs.writeFile(filePath, buffer);

    // Return file URL for frontend
    const fileUrl = `/videos/${fileName}`;

    // await Upload.create({
    //   filename: name,
    //   url: fileUrl
    // })

    return NextResponse.json({ success: true, url: fileUrl, fileName }, { status: 200 });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}

