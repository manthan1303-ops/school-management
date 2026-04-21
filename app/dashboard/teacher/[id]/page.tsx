"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import { set } from "mongoose";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface Teacher {
    _id: string;
    firstname: string;
    lastname: string;
    age: number;
    birth: string;
    gender: string;
    address: string;
    phone: string;
    eduction: string;
    subjectId: string;
    schoolId: string;
    filename: string;
    url: string;
}

interface Subject {
    _id: string;
    subjectname: string;
}

interface School {
    _id: string;
    schoolname: string;
}

export default function TeacherEdit() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [open, setOpen] = useState(true);
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [schools, setSchools] = useState<School[]>([]);
    const [teacherData, setTeacherData] = useState<Teacher | null>(null);
    const [formdata, setFormData] = useState({
        firstname: "",
        lastname: "",
        age: "",
        birth: "",
        gender: "",
        address: "",
        phone: "",
        eduction: "",
        subjectId: "",
        schoolId: "",
        filename: "",
    });
    const [file, setFile] = useState<File | null>(null);


    useEffect(() => {
        if (id) {
            fetchTeacher();
            fetchSchool();
            fetchSubject();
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

    const fetchTeacher = async () => {
        try {
            const response = await fetch(`/api/teacher/${id}`);
            const data = await response.json();

            if (data.success && data.data) {
                const tec = data.data;
                setTeacherData(tec);

                const subjectId = typeof tec.subjectId === 'object' && tec.subjectId?._id
                    ? tec.subjectId._id
                    : typeof tec.subjectId === 'string'
                        ? tec.subjectId
                        : '';

                const schoolId = typeof tec.schoolId === 'object' && tec.schoolId?._id
                    ? tec.schoolId._id
                    : typeof tec.schoolId === 'string'
                        ? tec.schoolId
                        : "";

                setFormData({
                    firstname: tec.firstname || "",
                    lastname: tec.lastname || "",
                    age: tec.age || 0,
                    birth: tec.birth || "",
                    address: tec.address || "",
                    phone: tec.phone || "",
                    gender: tec.gender || "",
                    eduction: tec.eduction || "",
                    subjectId: subjectId,
                    schoolId: schoolId,
                    filename: tec.filename || "",
                });
            }
        } catch (error) {
            console.error("Error fetching teacher data:", error);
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

    const fetchSubject = async () => {
        try {
            const res = await fetch('/api/subject?dropdown');
            const data = await res.json();
            if (data.success && data.data) {
                setSubjects(data.data);
            }
        } catch (error) {
            console.error("Error fetching subjects:", error);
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

            const res = await fetch("/api/teacheru", {
                method: "POST",
                body: formData,
            });
            data = await res.json();
        } else {
            data.fileName = formdata.filename;
            data.url = teacherData?.url || "";
        }
        console.log(data)

        if (formdata) {
            const formDataq = {
                firstname: formdata.firstname,
                lastname: formdata.lastname,
                age: Number(formdata.age),
                birth: formdata.birth,
                address: formdata.address,
                phone: formdata.phone,
                gender: formdata.gender,
                eduction: formdata.eduction,
                subjectId: formdata.subjectId,
                schoolId: formdata.schoolId,
                filename: data.fileName,
                url: data.url,
            };
            console.log(formDataq);

            const res = await fetch(`/api/teacher/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formDataq),
            });

            if (res.ok) {
                alert("Teacher updated successfully");
                router.push('/dashboard/teacher');
            } else {
                alert("Failed to update teacher");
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
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Teacher</span></button>

                        <div className="flex flex-col bg-white shadow-lg rounded-xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Teacher Edit Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                                <div className="grid grid-cols-2 gap-4">

                                    <div>
                                        <label className="font-semibold">Firstname:</label>
                                        <input
                                            type="text"
                                            value={formdata.firstname}
                                            name="firstname"
                                            className="w-full border p-2 rounded"
                                            onChange={handleChange} />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Lastname:</label>
                                        <input
                                            type="text"
                                            value={formdata.lastname}
                                            name="lastname"
                                            className="w-full border p-2 rounded"
                                            onChange={handleChange} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">

                                    <div>
                                        <label className="font-semibold">Age:</label>
                                        <input
                                            type="number"
                                            value={formdata.age}
                                            name="age"
                                            className="w-full border p-2 rounded"
                                            onChange={handleChange} />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Birth:</label>
                                        <input
                                            type="date"
                                            className="w-full border p-2 rounded"
                                            value={formdata.birth}
                                            name="birth"
                                            onChange={handleChange} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">

                                    <div>
                                        <label className="font-semibold">Eduction:</label>
                                        <input
                                            type="text"
                                            className="w-full border p-2 rounded"
                                            value={formdata.eduction}
                                            name="eduction"
                                            onChange={handleChange} />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Gender:</label>
                                        <select id="gender" value={formdata.gender}
                                            name="gender" onChange={handleChange} className="w-full border p-2 rounded">
                                            <option value="">-- Select Gender --</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">

                                    <div>
                                        <label className="font-semibold">Address:</label>
                                        <input
                                            type="text"
                                            className="w-full border p-2 rounded"
                                            value={formdata.address}
                                            onChange={handleChange} />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Phone:</label>
                                        <input
                                            type="number"
                                            className="w-full border p-2 rounded"
                                            value={formdata.phone}
                                            name="phone"
                                            onChange={handleChange} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">

                                    <div>
                                        <label htmlFor="schoolId" className="font-semibold">Subject ID:</label>
                                        <select
                                            id="subjectId"
                                            className="w-full border p-2 rounded"
                                            name="subjectId"
                                            value={formdata.subjectId}
                                            onChange={handleChange}
                                        >
                                            <option value=""> Select Subject Name</option>
                                            {subjects.map((sb) => (
                                                <option key={sb._id} value={sb._id}>
                                                    {sb.subjectname}
                                                </option>
                                            ))}
                                        </select>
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
                                </div>
                                <div>
                                    {/* Image Upload */}
                                    <div className="flex flex-col">
                                        <label className="font-semibold">Upload Image</label>
                                        <input type="file" accept="image/*" className="border p-2 rounded" onChange={handleFileChange} />
                                    </div>
                                </div>
                                {/* Update & Cancel Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/teacher" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded hover:bg-blue-700 transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold hover:bg-blue-700 transition mr-2">
                                        Update Teacher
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