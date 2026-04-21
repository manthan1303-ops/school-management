"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface School {
    _id: string;
    schoolname: string;
    address: string;
    phone: string;
    email: string;
    ownername: string;
    directorId: string;
    totalteachers: number;
    totalstudents: number;
    totalclasses: number;
    filename: string
    url: string;
}

interface Director {
    _id: string;
    firstname: string;
}

export default function SchoolEdit() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [open, setOpen] = useState(true);
    const [directors, setDirectors] = useState<Director[]>([]);
    const [schoolData, setSchoolData] = useState<School | null>(null);
    const [formdata, setFormData] = useState({
        schoolname: "",
        address: "",
        phone: "",
        email: "",
        ownername: "",
        directorId: "",
        totalteachers: "",
        totalstudents: "",
        totalclasses: "",
        filename: "",
    });
    const [file, setFile] = useState<File | null>(null);

    useEffect(() => {
        if (id) {
            fetchSchool();
            fetchDirector();
        }
    }, [id])

    // const getData = async () => {
    //     const respo = await fetch("/api/school")
    //     // console.log("dad", respo.json);
    //     const data = await respo.json();
    //     console.log(data.data)
    //     setSchool(data.data)
    // }

    // const handleEdit = (data) =>{

    //     route

    // }

    const fetchSchool = async () => {
        try {
            const response = await fetch(`/api/school/${id}`);
            const data = await response.json();

            if (data.success && data.data) {
                const sal = data.data;
                setSchoolData(sal);

                const directorId = typeof sal.directorId === 'object' && sal.directorId?._id
                    ? sal.directorId._id
                    : typeof sal.directorId === 'string'
                        ? sal.directorId
                        : "";

                setFormData({
                    schoolname: sal.schoolname || "",
                    address: sal.address || "",
                    phone: sal.phone || "",
                    email: sal.email || "",
                    ownername: sal.ownername || "",
                    directorId: directorId,
                    totalteachers: sal.totalteachers || 0,
                    totalstudents: sal.totalstudents || 0,
                    totalclasses: sal.totalclasses || 0,
                    filename: sal.filename || "",
                });
            }
        } catch (err) {
            console.error("Error fetching school data:", err);
        }
    };

    const fetchDirector = async () => {
        try {
            const res = await fetch("/api/director?dropdown");
            const data = await res.json();
            // console.log(data.data);
            if (data.success && data.data) {
                setDirectors(data.data)
            }
        } catch (err) {
            console.error("Error fetching Directors:", err);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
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

            const res = await fetch("/api/schoolu", {
                method: "POST",
                body: formData,
            });
            data = await res.json();
        } else {
            data.fileName = formdata.filename;
            data.url = schoolData?.url || "";
        }

        if (formdata) {
            const formDataq = {
                schoolname: formdata.schoolname,
                address: formdata.address,
                phone: formdata.phone.toString(),
                email: formdata.email,
                ownername: formdata.ownername,
                directorId: formdata.directorId,
                totalteachers: Number(formdata.totalteachers),
                totalstudents: Number(formdata.totalstudents),
                totalclasses: Number(formdata.totalclasses),
                filename: data.fileName,
                url: data.url
            };
            console.log(formDataq);

            const res = await fetch(`/api/school/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formDataq),
            });

            if (res.ok) {
                alert("School Updated Successfully!");
                router.push("/dashboard/school");
            } else {
                alert("Error updating school");
            }
        }
    }

    return (
        <div className="min-h-screen flex flex-col">

            <Headers toggle={() => setOpen(!open)} />

            <div className="flex flex-1 pt-[70px] overflow-hidden">

                <Sidebars open={open} />

                <div className={`flex-1 flex flex-col transition-all duration-300 bg-gray-200
                             ${open ? "ml-[260px]" : "ml-[0px]"}`}>

                    <div className="flex-1 overflow-auto px-2 py-6 mb-12">

                        {/* Back Button */}
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to School</span></button>

                        <div className="flex flex-col bg-white shadow-lg rounded-xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">School Edit Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Schoolname</label>
                                        <input
                                            type="text"
                                            className="w-full border p-2 rounded"
                                            value={formdata.schoolname}
                                            name="schoolname"
                                            onChange={handleChange} />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Address:</label>
                                        <input
                                            type="text"
                                            className="w-full border p-2 rounded"
                                            value={formdata.address}
                                            name="address"
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">

                                    <div>
                                        <label className="font-semibold">Phone:</label>
                                        <input
                                            type="number"
                                            className="w-full border p-2 rounded"
                                            value={formdata.phone}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Email:</label>
                                        <input
                                            type="email"
                                            value={formdata.email}
                                            name="email"
                                            className="w-full border p-2 rounded"
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Ownername</label>
                                        <input
                                            type="text"
                                            value={formdata.ownername}
                                            name="ownername"
                                            className="w-full border p-2 rounded"
                                            onChange={handleChange} />
                                    </div>
                                    <div>
                                        <label className="font-semibold">DirectorId:</label>
                                        <select
                                            name="directorId"
                                            value={formdata.directorId}
                                            className="w-full border p-2 rounded"
                                            onChange={handleChange}
                                        >
                                            <option value=""> Select Director Name</option>
                                            {directors.map((dr) => (
                                                <option key={dr._id} value={dr._id}>
                                                    {dr.firstname}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Total Teachers:</label>
                                        <input
                                            type="number"
                                            value={formdata.totalteachers}
                                            name="totalteachers"
                                            className="w-full border p-2 rounded"
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Total Students:</label>
                                        <input
                                            type="number"
                                            value={formdata.totalstudents}
                                            name="totalstudents"
                                            className="w-full border p-2 rounded"
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Total Classes:</label>
                                        <input
                                            type="number"
                                            value={formdata.totalclasses}
                                            name="totalclasses"
                                            className="w-full border p-2 rounded"
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="font-semibold">
                                            Select Image
                                        </label>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="w-full border p-2 rounded"
                                            onChange={handleFileChange}
                                        />
                                    </div>
                                </div>
                                {/* Update & Cancel Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/school" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded hover:bg-blue-700 transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold hover:bg-blue-700 transition mr-2">
                                        Update School
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div >
                </div >
                <Footer open={open} />
            </div >
        </div>
    )
}
