"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
// import ConfirmUpdate from "@/componet/confirm";
import { url } from "inspector";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { IoArrowBack } from "react-icons/io5";

interface Director {
    _id: string;
    firstname: string;
    lastname: string;
    email: string;
    phone: string;
    address: string;
    filename: string;
    url: string;
}

export default function DirectorEdit() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [open, setOpen] = useState(true);
    // const [submitting, setSubmitting] = useState(false);
    // const [loading, setLoading] = useState(true);
    const [directorData, setDirectorData] = useState<Director | null>(null);
    const [formdata, setFormData] = useState({
        firstname: "",
        lastname: "",
        birth: "",
        age: "",
        gender: "",
        email: "",
        phone: "",
        city: "",
        filename: "",
    });
    const [file, setFile] = useState<File | null>(null);
    const [openModal, setOpenModal] = useState(false);

    // const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (id) {
            fetchDirector();
        }
    }, [id])

    // const getData = async () => {
    //     const respo = await fetch("/api/director")
    //     // console.log("dad", respo.json);
    //     const data = await respo.json();
    //     console.log(data.data)
    //     setDirector(data.data)
    // }

    const fetchDirector = async () => {
        try {
            const response = await fetch(`/api/director/${id}`);
            const data = await response.json();
            if (data.success && data.data) {
                const dir = data.data;

                console.log("Fetched director data:", dir);
                setDirectorData(dir);

                setFormData({
                    firstname: dir.firstname || "",
                    lastname: dir.lastname || "",
                    birth: dir.birth || "",
                    age: dir.age || 0,
                    gender: dir.gender || "",
                    email: dir.email || "",
                    phone: dir.phone || "",
                    city: dir.city || "",
                    filename: dir.filename || ""
                });
            }
        } catch (error) {
            console.error("Error fetching director:", error);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, } = e.target;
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

            const res = await fetch("/api/directoru", {
                method: "POST",
                body: formData,
            });
            data = await res.json();
        } else {
            data.fileName = formdata.filename;
            data.url = directorData?.url || "";
        }

        if (formdata) {
            const formDataq = {
                firstname: formdata.firstname,
                lastname: formdata.lastname,
                birth: formdata.birth,
                age: formdata.age,
                gender: formdata.gender,
                email: formdata.email,
                phone: formdata.phone.toString(),
                city: formdata.city,
                filename: data.fileName,
                url: data.url
            };

            console.log(formDataq);

            const resp = await fetch(`/api/director/${id}`, {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formDataq),
            });

            if (resp.ok) {
                alert("Director Updated Successfully!");
                router.push("/dashboard/director");
            } else {
                alert("Error updating director");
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
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Director</span></button>

                        <div className="flex flex-col bg-white shadow-lg rounded-xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Director Edit Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">

                                {/* 1 Row, 2 Fields */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Firstname</label>
                                        <input type="text"
                                            id="firstname"
                                            value={formdata.firstname}
                                            name="firstname"
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded" />
                                    </div>

                                    <div>
                                        <label className="font-semibold">Lastname</label>
                                        <input type="text" id="lastname"
                                            value={formdata.lastname}
                                            name="lastname"
                                            onChange={handleChange} className="w-full border p-2 rounded" />
                                    </div>
                                </div>

                                {/* 2 Row */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Email</label>
                                        <input type="email" value={formdata.email}
                                            name="email" id="email" onChange={handleChange} className="w-full border p-2 rounded" />
                                    </div>

                                    <div>
                                        <label className="font-semibold">Phone</label>
                                        <input type="number" value={formdata.phone}
                                            name="phone" id="phone" onChange={handleChange} className="w-full border p-2 rounded" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Birth</label>
                                        <input type="date" id="birth" value={formdata.birth}
                                            name="birth" onChange={handleChange} className="w-full border p-2 rounded" />
                                    </div>

                                    <div>
                                        <label className="font-semibold">Age:</label>
                                        <input type="number" id="age" value={formdata.age}
                                            name="age" onChange={handleChange} className="w-full border p-2 rounded" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    {/* Gender */}
                                    <div>
                                        <label className="font-semibold block">Gender:</label>
                                        <select id="gender" value={formdata.gender}
                                            name="gender" onChange={handleChange} className="w-full border p-2 rounded">
                                            <option value="">-- Select Gender --</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    {/* Address */}
                                    <div>
                                        <label className="font-semibold">City</label>
                                        <input type="text" id="city" value={formdata.city}
                                            name="city" className="w-full border p-2 rounded" onChange={handleChange} />
                                    </div>
                                </div>

                                {/* Image Upload */}
                                <div className="flex flex-col">
                                    <label className="font-semibold">Upload Image</label>
                                    <input type="file" accept="image/*" className="border p-2 rounded" onChange={handleFileChange} />
                                </div>

                                {/* Update & Cancel Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/director" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded hover:bg-blue-700 hover:text-white transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold hover:bg-blue-700 transition mr-2">
                                        Update Director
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
