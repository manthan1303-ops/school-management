"use client"

import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface EmployeeInfo {
    _id: string;
    firstname: string;
    lastname: string;
}

export default function SalaryPage() {
    const router = useRouter();
    const [employee, setEmployee] = useState<EmployeeInfo[]>([]);
    const [open, setOpen] = useState(true);
    const [salData, setFormData] = useState({
        employeeId: "",
        salary: "",
        status: ""
    })
    const [success, setSuccess] = useState<boolean>(false);

    useEffect(() => {
        getDropdownlist();
    }, []);

    const getDropdownlist = async () => {
        const respo = await fetch("/api/employee/dropdown")
        // console.log("dad", respo.json);
        const data = await respo.json();
        console.log(data.data)
        setEmployee(data.data)
    }

    const handleChangeSalary = (field: string, value: string) => {
        setFormData((prev) =>
            ({ ...prev, [field]: value }));
    }

    // const handleChangeSalary = (value: number) => {
    //     if (value) {
    //         setSalary(Number(value))
    //     }
    // }

    // const handleChangeStatus = (value: string) => {
    //     if (value) {
    //         setStatus(value)
    //     }
    // }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const res = await fetch('/api/salary', {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                employeeId: salData.employeeId,
                salary: salData.salary,
                status: salData.status
            }),
        })
        console.log(res)
        const result = await res.json()
        if (res.ok) {
            setSuccess(true)
            router.push("/dashboard/salary")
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
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Salary</span></button>


                        <div className="flex flex-col bg-white shadow-lg rounded-2xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Salary Add Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                                {/* Employee Id */}
                                <div>
                                    <label className="font-semibold">Employee ID:</label>
                                    <select
                                        id="employeeId"
                                        className="w-full border p-2 rounded" 
                                        onChange={(e) => {
                                            handleChangeSalary("employeeId", e.target.value)
                                        }}
                                    >
                                        <option value="">Select Employee Name</option>
                                        {employee.map((ep) => (
                                            <option key={ep._id} value={ep._id}>
                                                {ep.firstname} {ep.lastname}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Salary */}
                                <div>
                                    <label className="font-semibold">Salary:</label>
                                    <input
                                        type="number"
                                        id="salary"
                                        className="w-full border p-2 rounded" 
                                        onChange={(e) => {
                                            handleChangeSalary("salary", e.target.value)
                                        }} />
                                </div>

                                {/* Status */}
                                <div>
                                    <label className="font-semibold">Status:</label>
                                    <input
                                        type="text"
                                        id="status"
                                        className="w-full border p-2 rounded" 
                                        onChange={(e) => {
                                            handleChangeSalary("status", e.target.value)
                                        }} />
                                </div>

                                {/* Submit Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/salary" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold transition mr-2">
                                        Create Salary
                                    </button>
                                </div>
                            </form>
                            {success && (
                                <div className="mt-6">
                                    <p className="text-green-600 mb-2">Uploaded successfully!</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}