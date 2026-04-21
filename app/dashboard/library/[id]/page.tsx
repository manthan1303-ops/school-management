"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface Library {
    _id: string;
    schoolId: string;
    bookname: string;
    bookcode: number;
    filename: string;
    url: string;
}

interface School {
    _id: string;
    schoolname: string;
}

export default function LibraryEdit() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [open, setOpen] = useState(true);
    const [schools, setSchools] = useState<School[]>([]);
    const [libraryData, setLibraryData] = useState<Library | null>(null);
    const [formdata, setFormdata] = useState({
        schoolId: "",
        bookname: "",
        bookcode: "",
        filename: "",
    });
    const [file, setFile] = useState<File | null>(null);

    useEffect(() => {
        if (id) {
            fetchLibrar();
            fetchSchool();
        }
    }, [id]);

    const fetchLibrar = async () => {
        try {
            const response = await fetch(`/api/library/${id}`);
            const data = await response.json();
            if (data.success && data.data) {
                const lib = data.data;
                setLibraryData(lib);

                const schoolId = typeof lib.schoolId === 'object' && lib.schoolId?._id
                    ? lib.schoolId._id
                    : typeof lib.schoolId === 'string'
                        ? lib.schoolId
                        : "";

                setFormdata({
                    schoolId: schoolId,
                    bookname: lib.bookname,
                    bookcode: lib.bookcode.toString(),
                    filename: lib.filename,
                });
            }
        } catch (error) {
            console.error("Error fetching library data:", error);
        }
    };

    const fetchSchool = async () => {
        try {
            const response = await fetch("/api/school?dropdown");
            const data = await response.json();
            if (data.success) {
                setSchools(data.data);
            }
        } catch (error) {
            console.error("Error fetching schools:", error);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormdata((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        let data = { fileName: "", url: "" };
        if (file) {
            const formData = new FormData();
            formData.append("image", file);

            const res = await fetch("/api/libraryu", {
                method: "POST",
                body: formData,
            });
            data = await res.json();
        } else {
            data.fileName = formdata.filename;
            data.url = libraryData?.url || "";
        }

        if (formdata) {
            const res = await fetch(`/api/library/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    schoolId: formdata.schoolId,
                    bookname: formdata.bookname,
                    bookcode: Number(formdata.bookcode),
                    filename: data.fileName,
                    url: data.url
                }),
                
            });

            if (res.ok) {
                alert("Library Updated Successfully!");
                router.push("/dashboard/library");
            } else {
                alert("Error updating library.");
            }
        }
    }
    // const route = useRouter();

    // const getData = async () => {
    //     const respo = await fetch("/api/library")
    //     // console.log("dad", respo.json);
    //     const data = await respo.json();
    //     console.log(data.data)
    //     setLibrary(data.data)
    // }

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
                        {/* Back Button */}
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Library</span></button>

                        <div className="flex flex-col bg-white shadow-lg rounded-xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Library Book Edit Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                                {/* School Id */}
                                <div>
                                    <label className="font-semibold">SchoolId:</label>
                                    <select
                                        id="schoolId"
                                        value={formdata.schoolId}
                                        name="schoolId"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange}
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
                                        value={formdata.bookname}
                                        name="bookname"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange}
                                    />
                                </div>
                                {/* Library Bookcode */}
                                <div>
                                    <label className="font-semibold">Book Code:</label>
                                    <input
                                        type="number"
                                        id="bookcode"
                                        value={formdata.bookcode}
                                        name="bookcode"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange}
                                    />
                                </div>

                                {/* Library BookImage */}
                                <div>
                                    <label className="font-semibold">Select Image:</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="w-full border p-2 rounded"
                                        onChange={handleFileChange}
                                    />
                                </div>

                                {/* Update & Cancel Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/library" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded hover:bg-blue-700 transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold hover:bg-blue-700 transition mr-2">
                                        Update Library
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