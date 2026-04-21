"use client"
import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react"
import { IoArrowBack } from "react-icons/io5";

interface SchoolInfo {
    _id: string;
    schoolname: string;
}

export default function LibraryAdd() {
    const router = useRouter();
    const [open, setOpen] = useState(true);
    const [file, setFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string>("");
    const [schools, setSchools] = useState<SchoolInfo[]>([]);
    const [formdata, setFormData] = useState({
        schoolId: "",
        bookname: "",
        bookcode: "",
        filename: "",
    });
    const [success, setSuccess] = useState<boolean>(false);

    useEffect(() => {
        getDropdownlist();
    }, []);

    const getDropdownlist = async () => {
        const respo = await fetch("/api/school/dropdown")
        // console.log("dad", respo.json);
        const data = await respo.json();
        console.log(data.data)
        setSchools(data.data)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    }

    const handleChangeLibrary = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    }


    // const handleChangeBookName = (value: string) => {
    //     if (value) {
    //         setBookname(value)
    //     }
    // }

    // const handleChangeBookCode = (value: number) => {
    //     if (value) {
    //         setBookCode(value)
    //     }
    // }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return alert("Please select a image first!");

        const formData = new FormData();
        formData.append("image", file);

        const res = await fetch("/api/libraryu", {
            method: "POST",
            body: formData,
        });

        const data = await res.json();
        if (data.success) {
            const resp = await fetch('/api/library', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    schoolId: formdata.schoolId,
                    bookname: formdata.bookname,
                    bookcode: formdata.bookcode,
                    filename: data.fileName,
                    url: data.url,
                }),
            })
            console.log(resp)
            if (resp.ok) {
                setSuccess(true)
                router.push("/dashboard/library")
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
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Library</span></button>

                        <div className="flex flex-col bg-white shadow-lg rounded-2xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Library Book Add Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">

                                {/* School Id */}
                                <div>
                                    <label className="font-semibold">SchoolId:</label>
                                    <select
                                        id="schoolId"
                                        className="w-full border p-2 rounded"
                                        onChange={(e) => {
                                            handleChangeLibrary("schoolId", e.target.value)
                                        }}
                                    >
                                        <option value=""> Select School Name</option>
                                        {schools.map((sc) => (
                                            <option key={sc._id} value={sc._id}>
                                                {sc.schoolname}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                {/* Library Bookname */}
                                <div>
                                    <label className="font-semibold">Book Name:</label>
                                    <input
                                        type="text"
                                        id="bookname"
                                        className="w-full border p-2 rounded"
                                        onChange={(e) => {
                                            handleChangeLibrary("bookname", e.target.value)
                                        }}
                                    />
                                </div>
                                {/* Library Bookcode */}
                                <div>
                                    <label className="font-semibold">Book Code:</label>
                                    <input
                                        type="number"
                                        id="bookcode"
                                        className="w-full border p-2 rounded"
                                        onChange={(e) => {
                                            handleChangeLibrary("bookcode", e.target.value)
                                        }}
                                    />
                                </div>

                                {/* Library BookImage */}
                                <div>
                                    <label className="font-semibold">Select Image:</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange}
                                    />
                                </div>
                                {/* Submit Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/library" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold transition mr-2">
                                        Create Library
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
// totalteachers,totalstudents,totalclasses,filename,url