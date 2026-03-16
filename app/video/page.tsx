"use client";
import React, { useState } from "react";

export default function UploadPdfPage() {
  const [file, setFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [phone, setPhone] = useState<string>("");

  // Handle file input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleChangeUsername = (value: string) => {
    if (value) {
      setUsername(value)
    }
  }

  const handleChangePhone = (value: string) => {
    if (value) {
      setPhone(value)
    }
  }

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert("Please select a Video first!");

    const formData = new FormData();
    formData.append("video", file);

    const res = await fetch("/api/video", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (data.success) {
      console.log(data.url);
      const formDataq = {
        username: username,
        phone: phone,
        filename: data.fileName,
        url: data.url
      }
      // console.log("data", formDataq)

      const resp = await fetch('/api/up',{
        method:"POST",
        headers:{
          "Content-Type" :"apllication/json",
        },
        body:JSON.stringify(formDataq),
      })

      setVideoUrl(data.url);
    } else {
      alert("Video upload failed: " + data.error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Upload Video</h1>

      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-3">
        <div className="flex">
          <label className="font-bold p-2">Username:</label>
          <input
            type="text"
            className="flex-col px-4 py-1 rounded-lg bg-white text-black"
            name="username"
            onChange={(e) => {
              handleChangeUsername(e.target.value)
            }}
          />
        </div>

        <div className="flex">
          <label className="font-bold p-2">Phone:</label>
          <input
            type="text"
            className="px-4 py-1 rounded-lg bg-white text-black"
            onChange={(e) => {
              handleChangePhone(e.target.value)
            }} />
        </div>
        <div className="flex">
            <label className="ml-1 pt-1">Select File:</label>
        <input
          type="file"
          accept="video/mp4" className="flex-col px-4 py-1 rounded-lg bg-white text-black" onChange={handleChange} />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Upload
        </button>
      </form>

      {videoUrl && (
        <div className="mt-6">
          <p className="text-green-600 mb-2">Uploaded successfully!</p>
          <img src={videoUrl} alt="Uploaded" className="w-64 rounded-lg shadow" />
        </div>
      )}
    </div>
  );
}
