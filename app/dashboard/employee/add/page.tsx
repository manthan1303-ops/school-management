"use client"
import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { IoArrowBack } from "react-icons/io5";

export default function EmployeeAdd() {
    const router = useRouter()
    const [file, setFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string>("");
    const [open, setOpen] = useState(true);
    const [empData, setFormData] = useState({
        firstname: "",
        lastname: "",
        birth: "",
        age: "",
        gender: "",
        city: "",
        email: "",
        phone: "",
        role: "",
        salary: "",
        hireDate: "",
        filename: "",
    });

    // const [name, setName] = useState<string>("");
    // const [role, setRole] = useState<string>("");
    // const [address, setAddress] = useState<string>("");
    // const [email, setEmail] = useState<string>("");
    // const [phone, setPhone] = useState<string>("");
    // const [salary, setSalary] = useState<number>(0);
    // const [hiredate, setHiredate] = useState<string>("");
    const [success, setSuccess] = useState<boolean>(false);

    // image change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    }

    // all field handle
    const handleChangeEmployee = (field: string, value: string) => {
        console.log({field} , {value});
        setFormData((prev) => //prev one field fetch 
            ({ ...prev, [field]: value })); //...prev field empty before value given database
    }


    // const handleChangeRole = (value: string) => {
    //     if (value) {
    //         setRole(value)
    //     }
    // }

    // const handleChangeAddress = (value: string) => {
    //     if (value) {
    //         setAddress(value)
    //     }
    // }

    // const handleChangeEmail = (value: string) => {
    //     if (value) {
    //         setEmail(value)
    //     }
    // }

    // const handleChangePhone = (value: string) => {
    //     if (value) {
    //         setPhone(value)
    //     }
    // }

    // const handleChangeSalary = (value: number) => {
    //     if (value) {
    //         setSalary(Number(value))
    //     }
    // }

    // const handleChangeHiredate = (value: string) => {
    //     if (value) {
    //         setHiredate(value)
    //     }
    // }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return alert("Please select a image first!");

        const formData = new FormData();
        formData.append("image", file);

        const res = await fetch("/api/employeeu", {
            method: "POST",
            body: formData,
        });

        const data = await res.json();

        // Post api Call
        if (data.success) {
            const resp = await fetch('/api/employee', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    firstname: empData.firstname,
                    lastname: empData.lastname,
                    birth: empData.birth,
                    age: empData.age,
                    gender: empData.gender,
                    city: empData.city,
                    email: empData.email,
                    phone: empData.phone,
                    salary: empData.salary,
                    role: empData.role,
                    hireDate: empData.hireDate.toString(),
                    filename: data.fileName,
                    url: data.url,
                }),
            })
            console.log(resp)
            if (resp.ok) {
                // router.push("/dashboard/employee")
                setSuccess(true)
            }
            setImageUrl(data.url);
        } else {
            alert("Upload faild: " + data.error)
        }
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Headers toggle={() => setOpen(!open)} />
            <div className="flex flex-1 pt-[70px] overflow-hidden">
                <Sidebars open={open} />
                <div className={`flex-1 flex flex-col transition-all duration-300 bg-gray-200
                         ${open ? "ml-[260px]" : "ml-[0px]"}`}>

                    <div className="flex-1 overflow-auto p-6 px-2 mb-12">

                        {/* Back Button */}
                        <button onClick={() => router.back()} className=" flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Employee</span></button>

                        <div className="flex flex-col bg-white shadow-lg rounded-2xl mx-auto">
                            <h1 className=" sticty flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Employee Add Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">First Name</label>
                                        <input type="text"
                                            id="firstname"
                                            onChange={(e) => { handleChangeEmployee("firstname", e.target.value) }}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Last Name</label>
                                        <input type="text"
                                            id="lastname"
                                            onChange={(e) => { handleChangeEmployee("lastname", e.target.value) }}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Birth:</label>
                                        <input type="date"
                                            id="birth"
                                            onChange={(e) => { handleChangeEmployee("birth", e.target.value) }}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Age:</label>
                                        <input type="number"
                                            id="age"
                                            onChange={(e) => { handleChangeEmployee("age", e.target.value) }}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Gender:</label>
                                        <select id="gender" onChange={(e) => { handleChangeEmployee("gender", e.target.value) }} className="w-full border p-2 rounded">
                                            <option value="">-- Select Gender --</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="font-semibold">City</label>
                                        <input
                                            type="text"
                                            id="city"
                                            onChange={(e) => {
                                                handleChangeEmployee("city", e.target.value)
                                            }}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Email</label>
                                        <input type="email" id="email" onChange={(e) => { handleChangeEmployee("email", e.target.value) }} className="w-full border p-2 rounded" />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Phone</label>
                                        <input type="number" id="phone" onChange={(e) => { handleChangeEmployee("phone", e.target.value) }} className="w-full border p-2 rounded" />
                                    </div>

                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Role</label>
                                        <input type="text" id="role" onChange={(e) => { handleChangeEmployee("role", e.target.value) }} className="w-full border p-2 rounded" />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Salary</label>
                                        <input type="number" id="salary" onChange={(e) => { handleChangeEmployee("salary", e.target.value) }} className="w-full border p-2 rounded" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">HireDate</label>
                                        <input type="date" id="hireDate" onChange={(e) => { handleChangeEmployee("hireDate", e.target.value) }} className="w-full border p-2 rounded" />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Upload Image</label>
                                        <input type="file" accept="image/*" className="border p-2 w-full rounded" onChange={handleChange} />
                                    </div>
                                </div>
                                {/* Submit & Cancel Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/employee" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold transition mr-2">
                                        Create Employee
                                    </button>
                                </div>
                            </form>
                            {success && <p className="flex justify-center text-green-600 mb-3 font-semibold">Form submitted successfully ✅</p>}
                        </div>
                    </div>
                </div>
                <Footer open={open} />
            </div>
        </div>

    );
}