"use client"
import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react"
import { IoArrowBack } from "react-icons/io5";

interface DirectorInfo {
    _id: string;
    firstname: string;
}

export default function SchoolPage() {
    const router = useRouter();
    const [open, setOpen] = useState(true);
    const [file, setFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string>("");
    const [director, setDirector] = useState<DirectorInfo[]>([]);

    const [schData, setFormData] = useState({
        schoolname: "",
        address: "",
        phone: "",
        email: "",
        ownername: "",
        directorId: "",
        totalteachers: "",
        totalstudents: "",
        totalclasses: "",
        filename: "",
    });
    const [success, setSuccess] = useState<boolean>(false);

    useEffect(() => {
        getDropdownlist();
    }, []);

    const getDropdownlist = async () => {
        const respo = await fetch("/api/director/dropdown")
        // console.log("dad", respo.json);
        const data = await respo.json();
        console.log(data.data)
        setDirector(data.data)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    }

    const handleChangeSchool = (field: string, value: string) => {
        setFormData((prev) =>
            ({ ...prev, [field]: value }));
    }

    // const handleChangeAddress = (value: string) => {
    //     if (value) {
    //         setAddress(value)
    //     }
    // }

    // const handleChangePhone = (value: string) => {
    //     if (value) {
    //         setPhone(value)
    //     }
    // }

    // const handleChangeEmail = (value: string) => {
    //     if (value) {
    //         setEmail(value)
    //     }
    // }

    // const handleChangeOwnername = (value: string) => {
    //     if (value) {
    //         setOwnername(value)
    //     }
    // }

    // const handleChangeDirector = (value: string) => {
    //     if (value) {
    //         setDirectorId(value)
    //     }
    // }

    // const handleChangeTotalTeacher = (value: number) => {
    //     if (value) {
    //         setTotalTeachers(value)
    //     }
    // }

    // const handleChangeTotalStudent = (value: number) => {
    //     if (value) {
    //         setTotalStudents(value)
    //     }
    // }

    // const handleChangeTotalClass = (value: number) => {
    //     if (value) {
    //         setTotalClasses(value)
    //     }
    // }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return alert("Please select a image first!");

        const formData = new FormData();
        formData.append("image", file);

        const res = await fetch("/api/schoolu", {
            method: "POST",
            body: formData,
        });

        const data = await res.json();
        if (data.success) {

            const resp = await fetch('/api/school', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    schoolname: schData.schoolname,
                    address: schData.address,
                    phone: schData.phone,
                    email: schData.email,
                    ownername: schData.ownername,
                    directorId: schData.directorId,
                    totalteachers: schData.totalteachers,
                    totalstudents: schData.totalstudents,
                    totalclasses: schData.totalclasses,
                    filename: data.fileName,
                    url: data.url,
                }),
            })
            console.log(resp)
            if (resp.ok) {
                setSuccess(true)
                router.push("/dashboard/school")
            }
            setImageUrl(data.url);
        } else {
            alert("Upload faild: " + data.error)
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
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to School</span></button>


                        <div className="flex flex-col bg-white shadow-lg rounded-2xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">School Add Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                                <div className="grid grid-cols-2 gap-4">
                                    {/* School Name */}
                                    <div>
                                        <label className="font-semibold">Schoolname:</label>
                                        <input
                                            type="text"
                                            id="schoolname"
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeSchool("schoolname", e.target.value)
                                            }} />
                                    </div>

                                    {/* School Address */}
                                    <div>
                                        <label className="font-semibold">Address:</label>
                                        <input
                                            type="text"
                                            id="address"
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeSchool("address", e.target.value)
                                            }}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    {/* school Phone */}
                                    <div>
                                        <label className="font-semibold">Phone:</label>
                                        <input
                                            type="number"
                                            id="phone"
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeSchool("phone", e.target.value)
                                            }}
                                        />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label className="font-semibold">Email:</label>
                                        <input
                                            type="email"
                                            id="email"
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeSchool("email", e.target.value)
                                            }}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    {/* Ownername */}
                                    <div>
                                        <label className="font-semibold">Ownername:</label>
                                        <input
                                            type="text"
                                            id="ownername"
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeSchool("ownername", e.target.value)
                                            }} />
                                    </div>

                                    {/* Director Id */}
                                    <div>
                                        <label className="font-semibold">DirectorId:</label>
                                        <select
                                            id="directorId"
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeSchool("directorId", e.target.value)
                                            }}
                                        >
                                            <option value=""> Select Director Name</option>
                                            {director.map((dr) => (
                                                <option key={dr._id} value={dr._id}>
                                                    {dr.firstname}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    {/* Total Teacher */}
                                    <div>
                                        <label className="font-semibold">Total Teachers:</label>
                                        <input
                                            type="number"
                                            id="totalteachers"
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeSchool("totalteachers", e.target.value);
                                            }}
                                        />
                                    </div>

                                    {/* Total Student */}
                                    <div>
                                        <label className="font-semibold">Total Students:</label>
                                        <input
                                            type="number"
                                            id="totalstudents"
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeSchool("totalstudents", e.target.value)
                                            }}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    {/* Total Classes */}
                                    <div>
                                        <label className="font-semibold">Total Classes:</label>
                                        <input
                                            type="number"
                                            id="totalclasses"
                                            className="w-full border p-2 rounded"
                                            onChange={(e) => {
                                                handleChangeSchool("totalclasses", e.target.value)
                                            }}
                                        />
                                    </div>
                                    {/* Image */}
                                    <div>
                                        <label className="font-semibold">Select Image:</label>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="w-full border p-2 rounded"
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                {/* Submit Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/school" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold transition mr-2">
                                        Create School
                                    </button>
                                </div>
                            </form>
                            {success && (
                                <div className="mt-6">
                                    <p className="text-green-800 mb-2">Uploaded successfully!</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <Footer open={open} />
            </div>
        </div>
    )
}
// totalteachers,totalstudents,totalclasses,filename,url