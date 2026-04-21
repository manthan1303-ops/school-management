"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import { set } from "mongoose";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface Subject {
    _id: string;
    subjectname: string;
    code: string;
}

export default function SubjectEdit() {
    const [open, setOpen] = useState(true);
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [subjectData, setSubjectData] = useState<Subject | null>(null);
    const [formdata, setFormData] = useState({
        subjectname: "",
        code: "",
    });

    useEffect(() => {
        if (id) {
            fetchSubject();
        }
    }, [id])
    // const route = useRouter();

    // const getData = async () => {
    //     const respo = await fetch("/api/subject")
    //     // console.log("dad", respo.json);
    //     const data = await respo.json();
    //     console.log(data.data)
    //     setSubject(data.data)
    // }

    const fetchSubject = async () => {
        try {
            const response = await fetch(`/api/subject/${id}`);
            const data = await response.json();
            if (data.success && data.data) {
                const sub = data.data;
                setSubjectData(sub);
                setFormData({
                    subjectname: sub.subjectname,
                    code: sub.code,
                });
                console.log("Fetched subject data:", sub);
            }
        } catch (error) {
            console.error("Error fetching subject data:", error);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (formdata) {
            const formDataq = {
                subjectname: formdata.subjectname,
                code: formdata.code,
            };

            console.log("Submitting form data:", formDataq);

            const resp = await fetch(`/api/subject/${id}`, {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formDataq),
            });

            if (resp.ok) {
                console.log("Subject updated successfully");
                router.push("/subject");
            } else {
                console.error("Failed to update subject");
            }
        }
    };
    // const handleEdit = (data) =>{

    //     route

    // }


    return (
        <div className="min-h-screen flex flex-col">

            <Headers toggle={() => setOpen(!open)} />

            <div className="flex flex-1 pt-[70px] overflow-hidden">

                <Sidebars open={open} />

                <div className={`flex-1 flex flex-col transition-all duration-300 bg-gray-200
                             ${open ? "ml-[260px]" : "ml-[0px]"}`}>

                    <div className="flex-1 overflow-auto px-2 py-6 mb-12">

                        {/* Back Button */}
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Subject</span></button>

                        <div className="flex flex-col bg-white shadow-lg rounded-xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Subject Edit Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                                <div>
                                    <label className="font-semibold">Subject Name:</label>
                                    <input
                                        type="text"
                                        className="w-full border p-2 rounded"
                                        value={formdata.subjectname}
                                        name="subjectname"
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="font-semibold">Subject Code:</label>
                                    <input
                                        type="number"
                                        className="w-full border p-2 rounded"
                                        value={formdata.code}
                                        name="code"
                                        onChange={handleChange}
                                    />
                                </div>
                                {/* Update & Cancel Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/subject" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded hover:bg-blue-700 transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold hover:bg-blue-700 transition mr-2">
                                        Update Subject
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <Footer open={open} />
            </div>
        </div>
    )
}