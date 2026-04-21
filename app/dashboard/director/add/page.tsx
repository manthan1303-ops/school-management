"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useRouter } from "next/navigation";
// import { useRouter } from "next/router";
import React, { useState } from "react";
import { IoArrowBack } from "react-icons/io5";

export default function DirectorAdd() {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string>("");
    const [open, setOpen] = useState(true);
    const [success, setSuccess] = useState<boolean>(false);

    const [directorData, setFormData] = useState({
        firstname: "",
        lastname: "",
        birth: "",
        age: "",
        gender: "",
        email: "",
        phone: "",
        city: "",
        filename: "",
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    }

    const handleChangeDirector = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));

    }

    // const handleChangeLastname = (value: string) => {
    //     if (value) {
    //         setLastname(value)
    //     }
    // }

    // const handleChangeEmail = (value: string) => {
    //     if (value) {
    //         setEmail(value)
    //     }
    // }

    // const handleChangePhone = (value: string) => {
    //     if (value) {
    //         setPhone(value)
    //     }
    // }

    // const handleChangeAddress = (value: string) => {
    //     if (value) {
    //         setAddress(value)
    //     }
    // }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!file) return alert("Please select a image!");

        const formData = new FormData();
        formData.append("image", file);

        const res = await fetch("/api/directoru", {
            method: "POST",
            body: formData,
        });

        const data = await res.json();

        if (data.success) {
            const resp = await fetch('/api/director', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    firstname: directorData.firstname,
                    lastname: directorData.lastname,
                    birth: directorData.birth,
                    age: directorData.age,
                    gender: directorData.gender,
                    email: directorData.email,
                    phone: directorData.phone.toString(),
                    city: directorData.city,
                    filename: data.fileName,
                    url: data.url
                }),
            })
            console.log(resp)
            if (resp.ok) {
                setSuccess(true)
                router.push("/dashboard/director")
            }
            setImageUrl(data.url);
        } else {
            alert("Upload faild: " + data.error)
        }
    }

    return (
        <div className="min-h-screen flex flex-col">

            <Headers toggle={() => setOpen(!open)} />
            
            <div className="flex flex-1 pt-[70px] overflow-hidden">
            
                <Sidebars open={open} />
            
                <div className={`flex-1 flex flex-col transition-all duration-300 bg-gray-200
                 ${open ? "ml-[260px]" : "ml-[0px]"}`}>

                    <div className="flex-1 overflow-auto py-6 px-2 mb-12">

                        {/* Back Button */}
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Director</span></button>


                        <div className="flex flex-col bg-white shadow-lg rounded-2xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Director Add Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">

                                {/* 1 Row, 2 Fields */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Firstname</label>
                                        <input type="text"
                                            id="firstname"
                                            onChange={(e) => { handleChangeDirector("firstname", e.target.value) }}
                                            className="w-full border p-2 rounded" />
                                    </div>

                                    <div>
                                        <label className="font-semibold">Lastname</label>
                                        <input type="text" id="lastname" onChange={(e) => { handleChangeDirector("lastname", e.target.value) }} className="w-full border p-2 rounded" />
                                    </div>
                                </div>

                                {/* 2 Row */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Email</label>
                                        <input type="email" id="email" onChange={(e) => { handleChangeDirector("email", e.target.value) }} className="w-full border p-2 rounded" />
                                    </div>

                                    <div>
                                        <label className="font-semibold">Phone</label>
                                        <input type="number" id="phone" onChange={(e) => { handleChangeDirector("phone", e.target.value) }} className="w-full border p-2 rounded" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Birth</label>
                                        <input type="date" id="birth" onChange={(e) => { handleChangeDirector("birth", e.target.value) }} className="w-full border p-2 rounded" />
                                    </div>

                                    <div>
                                        <label className="font-semibold">Age:</label>
                                        <input type="number" id="age" onChange={(e) => { handleChangeDirector("age", e.target.value) }} className="w-full border p-2 rounded" />
                                    </div>
                                </div>



                                <div className="grid grid-cols-2 gap-4">
                                    {/* Gender */}
                                    <div>
                                        <label className="font-semibold block">Gender:</label>
                                        <select id="gender" onChange={(e) => { handleChangeDirector("gender", e.target.value) }} className="w-full border p-2 rounded">
                                            <option value="">-- Select Gender --</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    {/* Address */}
                                    <div>
                                        <label className="font-semibold">City</label>
                                        <input type="text" id="city" className="w-full border p-2 rounded" onChange={(e) => { handleChangeDirector("city", e.target.value) }} />
                                    </div>
                                </div>

                                {/* Image Upload */}
                                <div className="flex flex-col">
                                    <label className="font-semibold">Upload Image</label>
                                    <input type="file" accept="image/*" className="border p-2 rounded" onChange={handleChange} />
                                </div>

                                {/* Submit Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/director" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold transition mr-2">
                                        Create Director
                                    </button>
                                </div>
                            </form>

                            {success && <p className="text-green-600 mt-4 font-semibold">Form submitted successfully ✅</p>}
                        </div>
                    </div>
                </div>
                <Footer open={open} />
            </div>
        </div>
    )
}