"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react"
import { IoArrowBack } from "react-icons/io5";

interface StudentInfo {
    _id: string;
    firstname: string;
    lastname: string;
}

interface RoomInfo {
    _id: string;
    roomname: string;
}

// interface Fees {
//     _id: string;
//     studentId: StudentInfo;
//     name: string;
//     amount: number;
//     lastdate: string;
//     status: string;
// }

export default function FeesAdd() {
    const router = useRouter();
    const [students, setStudents] = useState<StudentInfo[]>([]);
    const [rooms, setRooms] = useState<RoomInfo[]>([]);
    const [open, setOpen] = useState(true);
    const [feesData, setFormData] = useState({
        studentId: "",
        roomId: "",
        amount: "",
        lastdate: "",
        status: "",
    });
    const [success, setSuccess] = useState<boolean>(false);

    useEffect(() => {
        getDropdownlist();
    }, []);

    const getDropdownlist = async () => {
        const respo = await fetch("/api/student/dropdown")
        // console.log("dad", respo.json);
        const data = await respo.json();
        console.log(data.data)
        setStudents(data.data)
    }

    useEffect(() => {
        getDropDownlist();
    }, []);
    const getDropDownlist = async () => {
        const respo = await fetch("/api/room/dropdown")
        // console.log("dad", respo.json);
        const data = await respo.json();
        console.log(data.data)
        setRooms(data.data)
    }

    const handleChangeFees = (field: string, value: string) => {
        setFormData((prev) =>
            ({ ...prev, [field]: value }));
    }

    // const handleChangeAmount = (value: number) => {
    //     if (value) {
    //         setAmount(value)
    //     }
    // }

    // const handleChangeLastdate = (value: string) => {
    //     if (value) {
    //         setLastdate(value)
    //     }
    // }

    // const handleChangeStatus = (value: string) => {
    //     if (value) {
    //         setStatus(value);
    //     }
    // }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();


        // console.log(data);
        const res = await fetch('/api/fees', {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                studentId: feesData.studentId,
                roomId: feesData.roomId,
                amount: feesData.amount,
                lastdate: feesData.lastdate.toString(),
                status: feesData.status,
            }),
        })
        console.log(res)
        const result = await res.json()
        if (res.ok) {
            setSuccess(true)
            router.push("/dashboard/fees")
        } else {
            alert("Upload failed: " + result.error)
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
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Fees</span></button>

                        <div className="flex flex-col bg-white shadow-lg rounded-2xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Fees Add Form</h1>

                           <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                                {/* Student Id */}
                                {/* <div className="grid grid-cols-2 gap-4"> */}
                                    <div>
                                        <label className="font-semibold">StudentId:</label>
                                        <select
                                            id="studentId"
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeFees("studentId", e.target.value)
                                            }}>
                                            <option value=""> Select Student Name</option>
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
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeFees("roomId", e.target.value)
                                            }}>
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
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeFees("amount", e.target.value)
                                            }}
                                        />
                                    </div>
                                {/* </div> */}

                                {/* <div className="grid grid-cols-2 gap-4"> */}
                                    <div>
                                        <label className="font-semibold">LastDate:</label>
                                        <input
                                            type="date"
                                            id="lastdate"
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeFees("lastdate", e.target.value)
                                            }}
                                        />
                                    </div>
                                    <div >
                                        <label className="font-semibold">Status:</label>
                                        <input
                                            type="text"
                                            id="status"
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeFees("status", e.target.value)
                                            }}
                                        />
                                    </div>
                                {/* </div> */}


                                {/* Submit Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/fees" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold transition mr-2">
                                        Create Fees
                                    </button>
                                </div>
                            </form>
                            {success && <p className="text-green-600 mt-4 font-semibold">Form submitted successfully ✅</p>}
                        </div>
                    </div>
                </div>
                <Footer open={open} />
            </div>
        </div >
    )
}