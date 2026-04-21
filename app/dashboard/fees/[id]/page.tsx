"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface Fees {
    _id: string;
    studentId: string;
    roomId: string;
    name: string;
    amount: number;
    lastdate: string;
    status: string;
}

interface Room {
    _id: string;
    roomname: string;
}

interface Student {
    _id: string;
    firstname: string;
    lastname: string;
}

export default function FeesEdit() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [open, setOpen] = useState(true);
    const [feesData, setFeesData] = useState<Fees | null>(null);
    const [students, setStudents] = useState<Student[]>([]);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [formdata, setFormData] = useState({
        studentId: "",
        roomId: "",
        amount: "",
        lastdate: "",
        status: "",
    });


    useEffect(() => {
        if (id) {
            fetchFees();
            fetchStudent();
            fetchRoom()
        }
    }, [id]);
    // const route = useRouter();

    // const getData = async () => {
    //     const respo = await fetch("/api/fees")
    //     // console.log("dad", respo.json);
    //     const data = await respo.json();
    //     console.log(data.data)
    //     setFees(data.data)
    // }

    const fetchFees = async () => {
        try {
            const res = await fetch(`/api/fees/${id}`);
            const data = await res.json();

            if (data.success && data.data) {
                const fee = data.data;
                setFeesData(fee);

                const studentId = typeof fee.studentId === 'object' && fee.studentId?._id
                    ? fee.studentId._id
                    : typeof fee.studentId === 'string'
                        ? fee.studentId
                        : '';

                const roomId = typeof fee.roomId === 'object' && fee.roomId?._id
                    ? fee.roomId._id
                    : typeof fee.roomId === 'string'
                        ? fee.roomId
                        : '';

                setFormData({
                    studentId: studentId,
                    roomId: roomId,
                    amount: fee.amount || 0,
                    lastdate: fee.lastdate || "",
                    status: fee.status || "",
                });
            }
        } catch (error) {
            console.error("Error fetching fees data:", error);
        }
    };

    const fetchStudent = async () => {
        try {
            const res = await fetch('/api/student/dropdown');
            const data = await res.json();

            if (data.success && data.data) {
                setStudents(data.data);
            }
        } catch (error) {
            console.error("Error fetching student data:", error);
        }
    };

    const fetchRoom = async () => {
        try {
            const res = await fetch('/api/room/dropdown');
            const data = await res.json();

            if (data.success && data.data) {
                setRooms(data.data);
            }
        } catch (error) {
            console.error("Error fetching room data:", error);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const formData = {
            studentId: formdata.studentId,
            roomId: formdata.roomId,
            amount: Number(formdata.amount),
            lastdate: formdata.lastdate,
            status: formdata.status,
        }
        console.log(formData);

        const res = await fetch(`/api/fees/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });

        if (res.ok) {
            alert("Fees updated successfully");
            router.push('/dashboard/fees');
        } else {
            alert("Failed to update fees");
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
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Fees</span></button>


                        <div className="flex flex-col bg-white shadow-lg rounded-xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Fees Edit Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                                {/* Student Id */}
                                {/* <div className="grid grid-cols-2 gap-4"> */}
                                <div>
                                    <label className="font-semibold">StudentId:</label>
                                    <select
                                        id="studentId"
                                        value={formdata.studentId}
                                        name="studentId"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange}>
                                        <option value=""> Select Student Name </option>
                                        {students.map((st) => (
                                            <option key={st._id} value={st._id}>
                                                {st.firstname} {st.lastname}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="font-semibold">RoomId:</label>
                                    <select
                                        id="roomId"
                                        value={formdata.roomId}
                                        name="roomId"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange}>
                                        <option value="">Select Room</option>
                                        {rooms.map((rt) => (
                                            <option key={rt._id} value={rt._id}>
                                                {rt.roomname}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="font-semibold">Amount:</label>
                                    <input
                                        type="number"
                                        id="amount"
                                        value={formdata.amount}
                                        name="amount"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange}
                                    />
                                </div>
                                {/* </div> */}

                                {/* <div className="grid grid-cols-2 gap-4"> */}
                                <div>
                                    <label className="font-semibold">LastDate:</label>
                                    <input
                                        type="date"
                                        id="lastdate"
                                        value={formdata.lastdate}
                                        name="lastdate"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange}
                                    />
                                </div>
                                <div >
                                    <label className="font-semibold">Status:</label>
                                    <input
                                        type="text"
                                        id="status"
                                        value={formdata.status}
                                        name="status"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange}
                                    />
                                </div>
                                {/* </div> */}


                                {/* Update & Cancel Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/fees" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded hover:bg-blue-700 transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold hover:bg-blue-700 transition mr-2">
                                        Update Fees
                                    </button>
                                </div>
                            </form>

                        </div>
                    </div>
                </div>
                <Footer open={open} />
            </div>
        </div >
    )
}