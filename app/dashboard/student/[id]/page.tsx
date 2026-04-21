"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface Student {
    _id: string;
    firstname: string;
    lastname: string;
    age: number;
    birth: string;
    gender: string;
    address: string;
    phone: string;
    schoolId: string;
    roomId: string;
    filename: string;
    url: string;
}

interface School {
    _id: string;
    schoolname: string;
}

interface Room {
    _id: string;
    roomname: string;
}

export default function StudentEdit() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [open, setOpen] = useState(true);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [schools, setSchools] = useState<School[]>([]);
    const [studentData, setStudentData] = useState<Student | null>(null);
    const [formdatas, setFormData] = useState({
        firstname: "",
        lastname: "",
        age: "",
        birth: "",
        gender: "",
        address: "",
        phone: "",
        schoolId: "",
        roomId: "",
        filename: "",
    });
    const [file, setFile] = useState<File | null>(null);

    useEffect(() => {
        if (id) {
            fetchStudent();
            fetchSchool();
            fetchRoom();
        }
    }, [id])
    // const route = useRouter();

    // const getData = async () => {
    //     const respo = await fetch("/api/student")
    //     // console.log("dad", respo.json);
    //     const data = await respo.json();
    //     console.log(data.data)
    //     setStudent(data.data)
    // }

    // const handleEdit = (data) =>{

    //     route

    // }

    const fetchStudent = async () => {
        try {
            const res = await fetch(`/api/student/${id}`);
            const data = await res.json();
            if (data.success && data.data) {
                const stu = data.data;
                setStudentData(stu);

                const roomId = typeof stu.roomId === 'object' && stu.roomId?._id
                    ? stu.roomId._id
                    : typeof stu.roomId === 'string'
                        ? stu.roomId
                        : "";

                const schoolId = typeof stu.schoolId === 'object' && stu.schoolId?._id
                    ? stu.schoolId._id
                    : typeof stu.schoolId === 'string'
                        ? stu.schoolId
                        : "";

                setFormData({
                    firstname: stu.firstname || "",
                    lastname: stu.lastname || "",
                    age: stu.age || 0,
                    birth: stu.birth || "",
                    gender: stu.gender || "",
                    address: stu.address || "",
                    phone: stu.phone || "",
                    schoolId: schoolId,
                    roomId: roomId,
                    filename: stu.filename || "",
                });
            }
        } catch (error) {
            console.error("Error fetching student:", error);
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

    const fetchRoom = async () => {
        try {
            const res = await fetch('/api/room?dropdown');
            const data = await res.json();
            if (data.success && data.data) {
                setRooms(data.data);
            }
        } catch (error) {
            console.error("Error fetching rooms:", error);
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

            const res = await fetch("/api/studentu", {
                method: "POST",
                body: formData,
            });
            data = await res.json();
        } else {
            data.fileName = formdatas.filename;
            data.url = studentData?.url || "";
        }

        if (formdatas) {
            const formDataq = {
                firstname: formdatas.firstname,
                lastname: formdatas.lastname,
                age: Number(formdatas.age),
                birth: formdatas.birth,
                gender: formdatas.gender,
                address: formdatas.address,
                phone: formdatas.phone.toString(),
                schoolId: formdatas.schoolId,
                roomId: formdatas.roomId,
                filename: data.fileName,
                url: data.url,
            };
            console.log(formDataq);

            const res = await fetch(`/api/student/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formDataq),
            });

            if (res.ok) {
                alert("Student updated successfully");
                router.push('/dashboard/student');
            } else {
                alert("Failed to update student");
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

                    <div className="flex-1 overflow-auto py-6 px-2 mb-12">

                        {/* Back Button */}
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Student</span></button>


                        <div className="flex flex-col bg-white shadow-lg rounded-2xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Student Edit Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Firstname:</label>
                                        <input
                                            type="text"
                                            name="firstname"
                                            className="w-full border p-2 rounded"
                                            value={formdatas.firstname}
                                            onChange={handleChange} />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Lastname:</label>
                                        <input
                                            type="text"
                                            name="lastname"
                                            className="w-full border p-2 rounded"
                                            value={formdatas.lastname}
                                            onChange={handleChange} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Birth:</label>
                                        <input
                                            type="date"
                                            className="w-full border p-2 rounded"
                                            value={formdatas.birth}
                                            onChange={handleChange} />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Age:</label>
                                        <input
                                            type="number"
                                            value={formdatas.age}
                                            name="age"
                                            className="w-full border p-2 rounded"
                                            onChange={handleChange} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Gender:</label>
                                        <select id="gender" value={formdatas.gender}
                                            name="gender" onChange={handleChange} className="w-full border p-2 rounded">
                                            <option value="">-- Select Gender --</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="font-semibold">Address:</label>
                                        <input
                                            type="text"
                                            className="w-full border p-2 rounded"
                                            value={formdatas.address}
                                            name="address"
                                            onChange={handleChange} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Phone:</label>
                                        <input
                                            type="number"
                                            value={formdatas.phone}
                                            name="phone"
                                            className="w-full border p-2 rounded"
                                            onChange={handleChange} />
                                    </div>
                                    <div>
                                        <label htmlFor="schoolId" className="font-semibold">School ID:</label>
                                        <select
                                            id="schoolId"
                                            value={formdatas.schoolId}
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
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="schoolId" className="font-semibold">Room ID:</label>
                                        <select
                                            id="schooId"
                                            value={formdatas.roomId}
                                            name="roomId"
                                            className="w-full border p-2 rounded"
                                            onChange={handleChange}
                                        >
                                            <option value=""> Select Room Name</option>
                                            {rooms.map((rm) => (
                                                <option key={rm._id} value={rm._id}>
                                                    {rm.roomname}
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
                                </div>
                                {/* Update & Cancel Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/student" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded hover:bg-blue-700 transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold hover:bg-blue-700 transition mr-2">
                                        Update Student
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <Footer open={open} />
            </div>
        </div>
    );
}