"use client"
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react"
import { FaPlus } from "react-icons/fa";
import { Delete, DeleteIcon, Edit2Icon, View, ViewIcon } from "lucide-react";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import { IoArrowBack } from "react-icons/io5";
import Footer from "@/componet/footer";
import { ConfirmModal } from "@/componet/ui/confirm";

interface DirectorInfo {
    _id: string;
    firstname: string;
}

interface School {
    _id: string;
    schoolname: string;
    address: string;
    phone: string;
    email: string;
    ownername: string;
    directorId: DirectorInfo;
    totalteachers: number;
    totalstudents: number;
    totalclasses: number;
    filename: string
    url: string;
}

export default function SchoolAdd() {
    const router = useRouter();
    const [school, setSchool] = useState<School[]>([]);
    const [] = useState<string>("");
    const [open, setOpen] = useState(true);
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
    const [selectedSchool, setSelectedSchool] = useState<School | null>(null);

    useEffect(() => {
        getData();
    }, []);

    const route = useRouter();

    const getData = async () => {
        const respo = await fetch("/api/school")
        // console.log("dad", respo.json);
        const data = await respo.json();
        console.log(data.data)
        setSchool(data.data)
    }

    const handleDelete = async () => {

        const resp = await fetch(`/api/school/${selectedSchool?._id}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" }
        })
        console.log({ resp })

        if (resp.ok) {
            getData()
        }
        setSelectedSchool(null);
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

                        <h1 className="flex flex-col text-[24px] font-semibold justify-center items-center m-auto border-b-4">School Details</h1>

                        <button
                            className="flex font-bold text-white items-center gap-2 rounded-md px-4 my-7 mx-4 hover:bg-black hover:text-white pl-auto bg-blue-600"
                            onClick={() => router.push("/dashboard/school/add")}
                        >
                            <FaPlus />
                            <span>Add School</span>
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-scroll max-h-[590px] mx-3 border-1 border-gray-200 bg-white rounded-md text-black">
                        <table className="border-collapse w-full border-b-2 bg-white border-gray-300">
                            <thead className="sticky top-0 bg-gray-50 z-10 border-b-2 border-gray-300">
                                <tr className="font-semibold">
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Sr.No</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">SchoolName</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Address</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Phone</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Email</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Owner Name</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Director</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Total Teacher</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Total Student</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Total Class</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Filename</th>
                                    <th className="p-2 w-50">Action</th>
                                </tr>
                            </thead>
                            <tbody className="font-semibold">
                                {school.map((dir, i) => (
                                    <tr key={i}>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{i + 1}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.schoolname}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.address}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.phone}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.email}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.ownername}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.directorId.firstname}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.totalteachers}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.totalstudents}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.totalclasses}</td>
                                        <td className="py-2 my-2 flex justify-center items-center"><Image
                                            src={`/schools/${dir?.filename}`}
                                            width={50}
                                            height={54}
                                            alt={`${dir?.filename}`}
                                        /></td>
                                        <td className="border-l-2 border-gray-300">
                                            {/* button delete and edit */}
                                            <div className="flex justify-center gap-2">
                                                <Link
                                                    className="p-2 text-blue-500 font-bold  hover:"
                                                    href={`/school/view/${dir._id}`}
                                                >
                                                    View
                                                </Link>

                                                <Link className="p-2 text-green-600 font-bold  hover:" href={`/dashboard/school/${dir._id}`}>Edit</Link>

                                                <button className="p-2 text-red-600 font-bold  hover:"
                                                    onClick={() => {
                                                        setSelectedSchool(dir); setDeleteConfirmOpen(true);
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
                title="Delete School"
                message={`Are you sure you want to delete school "${selectedSchool?.schoolname}"?`}
                onConfirm={handleDelete}
                onCancel={() => setDeleteConfirmOpen(false)}
                confirmText="Confirm"
                cancelText="Cancel"
            />
        </div>
    )
}
// totalteachers,totalstudents,totalclasses,filename,url