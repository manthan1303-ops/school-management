"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface Room {
    _id: string;
    schoolId: School;
    roomname: string;
    teacherId: string | { _id: string; name: string };
    totalstudent: number;

}

interface School {
    _id: string;
    schoolname: string;
}

interface Teacher {
    _id: string;
    name: string;
}

export default function RoomEdit() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [schools, setSchools] = useState<School[]>([]);
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [roomData, setRoomData] = useState<Room | null>(null);
    const [open, setOpen] = useState(true);
    const [formData, setFormData] = useState({
        schoolId: "",
        roomname: "",
        teacherId: "",
        totalstudents: "",
    });

    useEffect(() => {
        if (id) {
            fetchRoom();
            fetchSchool();
            fetchTeacher();
        }
    }, [id]);

    // const route = useRouter();

    // const getData = async () => {
    //     const respo = await fetch("/api/room")
    //     // console.log("dad", respo.json);
    //     const data = await respo.json();
    //     console.log(data.data)
    //     setRoom(data.data)
    // }

    // const handleEdit = (data) =>{

    //     route

    // }
    const fetchRoom = async () => {
        try {
            const response = await fetch(`/api/room/${id}`);
            const data = await response.json();

            if (data.success && data.data) {
                const rom = data.data;
                setRoomData(rom);

                const teacherId = typeof rom.teacherId === 'object' && rom.teacherId?._id
                    ? rom.teacherId._id
                    : typeof rom.teacherId === 'string'
                        ? rom.teacherId
                        : '';

                const schoolId = typeof rom.schoolId === 'object' && rom.schoolId?._id
                    ? rom.schoolId._id
                    : typeof rom.schoolId === 'string'
                        ? rom.schoolId
                        : "";

                setFormData({
                    schoolId: schoolId,
                    roomname: rom.roomname || "",
                    teacherId: teacherId,
                    totalstudents: rom.totalstudents || 0,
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

    const fetchTeacher = async () => {
        try {
            const res = await fetch('/api/teacher?dropdown');
            const data = await res.json();
            if (data.success && data.data) {
                setTeachers(data.data);
            }
        } catch (error) {
            console.error("Error fetching subjects:", error);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data = {
            schoolId: formData.schoolId,
            roomname: formData.roomname,
            teacherId: formData.teacherId,
            totalstudents: Number(formData.totalstudents),
        };
        console.log(data);

        const res = await fetch(`/api/room/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (res.ok) {
            alert("Room updated successfully");
            router.push("/room");
        } else {
            alert("Failed to update room");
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
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /><span>Back to Room</span></button>

                        <div className="flex flex-col bg-white shadow-lg rounded-xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Room Edit Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                                {/* School Id */}
                                <div>
                                    <label className="font-semibold">School ID:</label>
                                    <select
                                        id="schoolId"
                                        value={formData.schoolId}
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
                                {/* Room Name */}
                                <div>
                                    <label className="font-semibold">Room Name:</label>
                                    <input
                                        type="text"
                                        id="roomname"
                                        value={formData.roomname}
                                        name="roomname"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange} />
                                </div>
                                <div>
                                    <label className="font-semibold">Teacher ID:</label>
                                    <select
                                        id="teacherId"
                                        value={formData.roomname}
                                        name="roomname"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Teacher Name</option>
                                        {teachers.map((te) => (
                                            <option key={te._id} value={te._id}>
                                                {te.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="font-semibold">Total Student:</label>
                                    <input
                                        type="number"
                                        id="totalstudents"
                                        value={formData.roomname}
                                        name="roomname"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange} />
                                </div>
                                {/* Update & Cancel Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/room" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded hover:bg-blue-700 transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold hover:bg-blue-700 transition mr-2">
                                        Update Room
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