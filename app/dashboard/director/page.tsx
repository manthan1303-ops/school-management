"use client"

import Image from "next/image";
// import { METHODS } from "http";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Footer from "@/componet/footer";
import { IoArrowBack } from "react-icons/io5";
import { ConfirmModal } from "@/componet/ui/confirm";

// details in director 
interface Director {
    _id: string;
    firstname: string;
    lastname: string;
    birth: string;
    age: number;
    gender: string;
    email: string;
    phone: string;
    city: string;
    filename: string;
    url: string;
}

// Director data show karva mate page
export default function DirectorPage() {
    const router = useRouter();
    const [director, setDirector] = useState<Director[]>([]);
    const [selectedDirector, setSelectDirector] = useState<Director | null>(null);
    const [] = useState<string>("");
    const [open, setOpen] = useState(true);
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

    useEffect(() => {
        getData();
    }, [])
    // const route = useRouter();

    const getData = async () => {
        const respo = await fetch("/api/director")
        // console.log("dad", respo.json);
        const data = await respo.json();
        console.log(data.data)
        setDirector(data.data)
    }

    // id delete karva mate
    const handleDelete = async () => {

        const resp = await fetch(`/api/director/${selectedDirector?._id}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
        })

        console.log({ resp });
        if (resp.ok) {
            getData();
        }
        setDeleteConfirmOpen(false);
        setSelectDirector(null);
    }

    // html code

    return (
        <div className="min-h-screen flex flex-col">

            <Headers toggle={() => setOpen(!open)} />

            <div className="flex flex-1 pt-[70px] overflow-hidden">

                <Sidebars open={open} />

                <div className={`flex-1 flex flex-col transition-all duration-300 bg-gray-200
                 ${open ? "ml-[260px]" : "ml-[0px]"}`}>


                    <div className="sticky flex mx-4">
                        <button onClick={() => router.back()} className="bg-blue-600 text-white font-bold rounded-full p-1 my-7 hover:bg-black"><IoArrowBack size={30} /></button>

                        <h1 className="flex flex-col text-[24px] font-semibold justify-center items-center m-auto border-b-4">Director Details</h1>

                        <button
                            className="flex font-bold text-white items-center gap-2 rounded-md px-4 my-7 mx-4 hover:bg-black hover:text-white pl-auto bg-blue-600"
                            onClick={() => router.push("/dashboard/director/add")}>
                            <FaPlus />
                            <span>Add Director</span>
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-scroll max-h-[530px] mx-3 border-1 border-gray-200 bg-white rounded-md text-black">
                        <table className="border-collapse w-full border-b-2 bg-white border-gray-300">
                            <thead className="sticky top-0 bg-gray-50 z-10 border-b-2 border-gray-300">
                                <tr className="font-semibold">
                                    <th className="p-2 border-r-2 w-auto border-gray-300">S.No</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Firstname</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Lastname</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Birth</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Age</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Gender</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Email</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Phone</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">City</th>
                                    <th className="p-2 border-r-2 w-auto border-gray-300">Image</th>
                                    <th className="p-2 w-50">Action</th>
                                </tr>
                            </thead>
                            <tbody className="font-semibold">
                                {director.map((dir, i) => (
                                    <tr key={i}>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{i + 1}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.firstname}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.lastname}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.birth}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.age}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.gender}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.email}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.phone}</td>
                                        <td className="p-2 text-center border-r-2 border-gray-300">{dir.city}</td>
                                        <td className="py-2 my-2 flex justify-center items-center  "><Image
                                            src={`/directors/${dir?.filename}`}
                                            width={50}
                                            height={54}
                                            alt={`${dir?.filename}`}

                                        /></td>
                                        <td className="border-l-2 border-gray-300">
                                            {/* button delete and edit */}
                                            <div className="flex justify-center gap-2">
                                                <Link
                                                    className="p-2 text-blue-500 font-bold  hover:"
                                                    href={`/director/view/${dir._id}`}
                                                >
                                                    View
                                                </Link>

                                                <Link className="p-2 text-green-600 font-bold  hover:" href={`/dashboard/director/${dir._id}`}>Edit</Link>

                                                <button className="p-2 text-red-600 font-bold  hover:"
                                                    onClick={() => {
                                                        setSelectDirector(dir);
                                                        setDeleteConfirmOpen(true)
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

                </div>
                <Footer open={open} />
            </div >
            <ConfirmModal
                id="delete_model"
                open={deleteConfirmOpen}
                title="Delete Director"
                message={`Are you sure you want to delete the student "${selectedDirector?.firstname} ${selectedDirector?.lastname}"?`}
                onConfirm={handleDelete}
                onCancel={() => setDeleteConfirmOpen(false)}
                confirmText="Confirm"
                cancelText="Cancel"
            />
        </div >

    );
}