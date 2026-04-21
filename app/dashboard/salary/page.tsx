"use client"

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { DeleteIcon, Edit2Icon, ViewIcon } from "lucide-react";
import Footer from "@/componet/footer";
import { IoArrowBack } from "react-icons/io5";
import Sidebars from "@/componet/sidebar";
import Headers from "@/componet/header";
import { ConfirmModal } from "@/componet/ui/confirm";

interface EmployeeInfo {
    _id: string;
    firstname: string;
    lastname: string;
}

interface Salary {
    _id: string;
    employeeId: EmployeeInfo;
    salary: number;
    status: string;
}

export default function SalaryAdd() {
    const router = useRouter();
    const [salary, setSalary] = useState<Salary[]>([]);
    const [] = useState<string>("");
    const [open, setOpen] = useState(true);
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
    const [selectedSalary, setSelectSalary] = useState<Salary | null>(null);

    useEffect(() => {
        getData();
    }, []);

    const route = useRouter();

    const getData = async () => {
        const respo = await fetch("/api/salary")
        // console.log("dad", respo.json);
        const data = await respo.json();
        console.log(data.data)
        setSalary(data.data)
    }

    const handleDelete = async () => {

        const resp = await fetch(`/api/salary/${selectedSalary?._id}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" }
        })
        console.log({ resp })

        if (resp.ok) {
            getData()
        }
        setSelectSalary(null);
        setDeleteConfirmOpen(false);
    }

    return (
        <div className="min-h-screen flex flex-col">

            <Headers toggle={() => setOpen(!open)} />

            <div className="flex flex-1 pt-[70px] overflow-hidden">

                <Sidebars open={open} />

                <div className={`flex-1 flex flex-col transition-all duration-300 bg-gray-200
                         ${open ? "ml-[260px]" : "ml-[0px]"}`}>


                    <div className="sticky flex mx-4">
                        <button onClick={() => router.back()} className="bg-blue-600 text-white font-bold rounded-full p-1 my-7 hover:bg-black"><IoArrowBack size={30} /></button>

                        <h1 className="flex flex-col text-[24px] font-semibold justify-center items-center m-auto border-b-4">Salary Details</h1>

                        <button
                            className="flex font-bold text-white items-center gap-2 rounded-md px-4 my-7 mx-4 hover:bg-black hover:text-white pl-auto bg-blue-600"
                            onClick={() => router.push("/dashboard/salary/add")}
                        >
                            <FaPlus />
                            <span>Add Salary</span>
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-scroll max-h-[590px] mx-3 border-1 border-gray-200 bg-white rounded-md text-black">
                        <table className="border-collapse w-full border-b-2 bg-white border-gray-300">
                            <thead className="sticky top-0 bg-gray-50 z-10 border-b-2 border-gray-300">
                                <tr className="font-semibold">
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Sr.No</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Employee</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Salary</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Status</th>
                                    <th className="p-2 w-50">Action</th>
                                </tr>
                            </thead>
                            <tbody className="font-semibold">
                                {salary.map((dir, i) => (
                                    <tr key={i}>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{i + 1}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir?.employeeId?.firstname} {dir?.employeeId?.lastname}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.salary}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.status}</td>
                                        <td className="border-l-2 border-gray-300">
                                            {/* button delete and edit */}
                                            <div className="flex justify-center gap-2">
                                                <Link
                                                    className="p-2 text-blue-500 font-bold  hover:"
                                                    href={`/salary/view/${dir._id}`}
                                                >
                                                    View
                                                </Link>

                                                <Link className="p-2 text-green-600 font-bold  hover:" href={`/dashboard/salary/${dir._id}`}>Edit</Link>

                                                <button className="p-2 text-red-600 font-bold  hover:"
                                                    onClick={() => {
                                                        setSelectSalary(dir); setDeleteConfirmOpen(true);
                                                    }}>
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <Footer open={open} />
                </div>
            </div>
            <ConfirmModal
                id="delete_model"
                open={deleteConfirmOpen}
                title="Delete Salary"
                message={`Are you sure you want to delete the salary "${selectedSalary?.employeeId.firstname} ${selectedSalary?.employeeId.lastname}"?`}
                onConfirm={handleDelete}
                onCancel={() => setDeleteConfirmOpen(false)}
                confirmText="Confirm"
                cancelText="Cancel"
            />
        </div>
    )
}