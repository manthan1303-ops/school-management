"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import { set } from "mongoose";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface User {
    _id: string;
    username: string;
    email: string;
    password: string;
    schoolId: string;
    filename: string;
    url: string;
}

interface School {
    _id: string;
    schoolname: string;
}

export default function UserEdit() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [open, setOpen] = useState(true);
    const [userData, setUserData] = useState<User | null>(null);
    const [schools, setSchools] = useState<School[]>([]);
    const [formdata, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        schoolId: "",
        filename: "",
    });
    const [file, setFile] = useState<File | null>(null);


    useEffect(() => {
        if (id) {
            fetchUser();
            fetchSchool();
        }
    }, [id])
    // const route = useRouter();

    // const getData = async () => {
    //     const respo = await fetch("/api/teacher")
    //     // console.log("dad", respo.json);
    //     const data = await respo.json();
    //     console.log(data.data)
    //     setTeacher(data.data)
    // }

    // const handleEdit = (data) =>{

    //     route

    // }

    const fetchUser = async () => {
        try {
            const response = await fetch(`/api/user/${id}`);
            const data = await response.json();

            if (data.success && data.data) {
                const use = data.data;
                setUserData(use);

                const schoolId = typeof use.schoolId === 'object' && use.schoolId?._id
                    ? use.schoolId._id
                    : typeof use.schoolId === 'string'
                        ? use.schoolId
                        : "";

                setFormData({
                    username: use.username || "",
                    email: use.email || "",
                    password: use.password || "",
                    schoolId: schoolId,
                    filename: use.filename || "",
                });
            }
        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };

    const fetchSchool = async () => {
        try {
            const res = await fetch('/api/school?dropdown');
            const data = await res.json();
            if (data.success && data.data) {
                setSchools(data.data);
            }
        } catch (error) {
            console.error("Error fetching schools:", error);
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
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        let data = { fileName: "", url: "" };
        if (file) {
            const formData = new FormData();
            formData.append("image", file);

            const res = await fetch("/api/userimage", {
                method: "POST",
                body: formData,
            });
            data = await res.json();
        } else {
            data.fileName = formdata.filename;
            data.url = userData?.url || "";
        }

        if (formdata) {
            const formDataq = {
                username: formdata.username,
                email: formdata.email,
                password: formdata.password,
                schoolId: formdata.schoolId,
                filename: data.fileName,
                url: data.url,
            };
            console.log(formDataq);

            const res = await fetch(`/api/user/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formDataq),
            });

            if (res.ok) {
                alert("User updated successfully");
                router.push('/user');
            } else {
                alert("Failed to update User");
            }
        }
    };


    return (
        <div className="min-h-screen flex flex-col">

            <Headers toggle={() => setOpen(!open)} />

            <div className="flex flex-1 pt-[70px] overflow-hidden">

                <Sidebars open={open} />

                <div className={`flex-1 flex flex-col transition-all duration-300 bg-gray-200
                             ${open ? "ml-[260px]" : "ml-[0px]"}`}>

                    <div className="flex-1 overflow-auto px-2 py-6 mb-12">

                        {/* Back Button */}
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to User</span></button>

                        <div className="flex flex-col bg-white shadow-lg rounded-xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">User Edit Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">

                                <div>
                                    <label className="font-semibold">Username:</label>
                                    <input
                                        type="text"
                                        value={formdata.username}
                                        name="name"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange} />
                                </div>
                                <div>
                                    <label className="font-semibold">Email:</label>
                                    <input
                                        type="email"
                                        value={formdata.email}
                                        name="age"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange} />
                                </div>
                                <div>
                                    <label className="font-semibold">Password:</label>
                                    <input
                                        type="text"
                                        className="w-full border p-2 rounded"
                                        value={formdata.password}
                                        name="birth"
                                        onChange={handleChange} />
                                </div>
                                <div>
                                    <label htmlFor="schoolId" className="font-semibold">School ID:</label>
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
                                <div>
                                    <label htmlFor="" className="font-semibold">Select Image</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="w-full border p-2 rounded"
                                        onChange={handleFileChange}
                                    />
                                </div>
                                {/* Update & Cancel Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/user" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded hover:bg-blue-700 hover:text-white transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold hover:bg-blue-700 transition mr-2">
                                        Update User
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
