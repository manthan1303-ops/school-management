"use client"


import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { IoArrowBack } from "react-icons/io5";

export default function SubjectPage() {
    const router = useRouter();
    const [subData, setFormData] = useState({
        subjectname: "",
        code: "",
    });
    const [success, setSuccess] = useState<boolean>(false);
    const [open, setOpen] = useState(true);

    const handleChangeSubject = (field: string, value: string) => {
        setFormData((prev) =>
            ({ ...prev, [field]: value }));
    }

    // const handleChangeCode = (value: string) => {
    //     if (value) {
    //         setCode(value)
    //     }
    // }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch('/api/subject', {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                subjectname: subData.subjectname,
                code: subData.code.toString()
            }),
        })
        console.log(res)
        const result = await res.json()
        if (res.ok) {
            setSuccess(true)
            router.push("/dashboard/subject")
        } else {
            alert("Upload failed: " + result.error)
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
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Subject</span></button>


                        <div className="flex flex-col bg-white shadow-lg rounded-2xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Subject Add Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                                <div>
                                    <label className="font-semibold">Subject Name:</label>
                                    <input
                                        type="text"
                                        id="subjectname"
                                        className="w-full border p-2 rounded"
                                        onChange={(e) => {
                                            handleChangeSubject("subjectname", e.target.value)
                                        }}
                                    />
                                </div>
                                <div>
                                    <label className="font-semibold">Subject Code:</label>
                                    <input
                                        type="number"
                                        id="code"
                                        className="w-full border p-2 rounded"
                                        onChange={(e) => {
                                            handleChangeSubject("code", e.target.value)
                                        }}
                                    />
                                </div>
                                {/* Submit Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/subject" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold transition mr-2">
                                        Create Subject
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