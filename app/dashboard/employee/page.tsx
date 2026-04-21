"use client"

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Footer from "@/componet/footer";
import { IoArrowBack } from "react-icons/io5";
import { ConfirmModal } from "@/componet/ui/confirm";

interface Employee {
    _id: string;
    firstname: string;
    lastname: string;
    birth: string;
    age: number;
    gender: string;
    city: string;
    email: string;
    phone: string;
    role: string;
    salary: number;
    hireDate: string;
    filename: string;
    url: string;
}

// Employee function for show data
export default function EmployeePage() {
    const router = useRouter();
    const [employee, setEmployee] = useState<Employee[]>([]);
    const [] = useState<string>("");
    const [open, setOpen] = useState(true);
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
    const [selectedEmployee, setSelectEmployee] = useState<Employee | null>(null);

    useEffect(() => {
        getData();
    }, [])
    const route = useRouter();

    const getData = async () => {
        const resp = await fetch("/api/employee")
        const data = await resp.json();
        console.log(data.data);
        setEmployee(data.data)
    }

    // id delete
    const handleDelete = async () => {

        const respo = await fetch(`/api/employee/${selectedEmployee?._id}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
        })

        console.log({ respo });

        if (respo.ok) {
            getData();
        }
        setDeleteConfirmOpen(false);
        setSelectEmployee(null);
    }

    // html code

    return (
        <div className="min-h-screen flex flex-col">

            <Headers toggle={() => setOpen(!open)} />

            <div className="flex flex-1 pt-[70px] overflow-hidden">

                <Sidebars open={open} />

                <div className={`flex-1 flex flex-col transition-all duration-300 bg-gray-200 w-[60px]
                         ${open ? "ml-[260px]" : "ml-[0px]"}`}>


                    <div className="sticky flex mx-4">
                        <button onClick={() => router.back()} className="bg-blue-600 text-white font-bold rounded-full p-1 my-7 hover:bg-black"><IoArrowBack size={30} /></button>

                        <h1 className="flex flex-col text-[24px] font-semibold justify-center items-center m-auto border-b-4">Employee Details</h1>

                        <button
                            className="flex font-bold text-white items-center gap-2 rounded-md px-4 my-7 mx-4 hover:bg-black hover:text-white pl-auto bg-blue-600"
                            onClick={() => router.push("/dashboard/employee/add")}>
                            <FaPlus />
                            <span>Add Employee</span>
                        </button>
                    </div>


                    <div className="flex-1 overflow-y-scroll max-h-[530px] mx-3 border-1 border-gray-200 bg-white rounded-md text-black">

                        <table className="border-collapse w-full border-b-2 bg-white border-gray-300">
                            <thead className="sticky top-0 bg-gray-50 z-10 border-b-2 border-gray-300">
                                <tr className="font-semibold">
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Sr.No</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">FirstName</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">LastName</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">BirthDate</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Age</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Gender</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">City</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Email</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Phone</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Role</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Salary</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Hiredate</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Image</th>
                                    <th className="p-2 w-50">Action</th>
                                </tr>
                            </thead>
                            <tbody className="font-semibold">
                                {employee.map((dir, i) => (
                                    <tr key={i} className="">
                                        <td className="p-2 text-center border-r-2 border-gray-300">{i + 1}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.firstname}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.lastname}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.birth}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.age}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.gender}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.city}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.email}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.phone}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.role}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.salary}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.hireDate}</td>
                                        <td className="py-2 my-2 flex justify-center items-center"><Image
                                            src={`/employees/${dir?.filename}`}
                                            width={50}
                                            height={54}
                                            alt={`${dir?.filename}`}
                                        /></td>
                                        <td className="border-l-2 border-gray-300">
                                            {/* button delete and edit */}
                                            <div className="flex justify-center gap-2">
                                                <Link
                                                    className="p-2 text-blue-500 font-bold  hover:"
                                                    href={`/employee/view/${dir._id}`}
                                                >
                                                    View
                                                </Link>

                                                <Link className="p-2 text-green-600 font-bold  hover:" href={`/dashboard/employee/${dir._id}`}>Edit</Link>

                                                <button className="p-2 text-red-600 font-bold  hover:"
                                                    onClick={() => {
                                                        setSelectEmployee(dir);
                                                        setDeleteConfirmOpen(true);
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
                title="Delete Employee"
                message={`Are you sure you want to delete the employee "${selectedEmployee?.firstname} ${selectedEmployee?.lastname}"?`}
                onConfirm={handleDelete}
                onCancel={() => setDeleteConfirmOpen(false)}
                confirmText="Confirm"
                cancelText="Cancel"
            />
        </div>
    );
}