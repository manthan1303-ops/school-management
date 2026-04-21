"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import { url } from "inspector";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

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

export default function EmployeeEdit() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [open, setOpen] = useState(true);
    const [employee, setEmployee] = useState<Employee | null>(null);
    const [formdata, setFormData] = useState({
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
    const [file, setFile] = useState<File | null>(null);

    // id fetch
    useEffect(() => {
        if (id) {
            fetchemployee();
        }
    }, [id])

    // const getData = async () => {
    //     const respo = await fetch("/api/employee")
    //     // console.log("dad", respo.json);
    //     const data = await respo.json();
    //     console.log(data.data)
    //     setEmployee(data.data)
    // }

    // Emp Data fetch
    const fetchemployee = async () => {
        try {
            const response = await fetch(`/api/employee/${id}`);
            const data = await response.json();
            if (data.success && data.data) {
                const emp = data.data;

                console.log("fetching employee data", emp);
                setEmployee(emp);

                setFormData({
                    firstname: emp.firstname || "",
                    lastname: emp.lastname || "",
                    birth: emp.birth || "",
                    age: emp.age || "",
                    gender: emp.gender || "",
                    city: emp.city || "",
                    email: emp.email || "",
                    phone: emp.phone || "",
                    role: emp.role || "",
                    salary: emp.salary || "",
                    hireDate: emp.hireDate || "",
                    filename: emp.filename || "",
                });
            }
        } catch (error) {
            console.error("Error fetching employee:", error);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev, //...prev field empty before value given database
            [name]: value,
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
        }
    };

    // handle Submit
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        let data = { fileName: "", url: "" };
        if (file) {
            const formData = new FormData();
            formData.append("image", file);

            const res = await fetch(`/api/employeeu`, {
                method: "POST",
                body: formData,
            });
            data = await res.json();
        } else {
            data.fileName = formdata.filename;
            data.url = employee ? employee.url : "";
        }

        if (formdata) {
            const formDataq = {
                firstname: formdata.firstname,
                lastname: formdata.lastname,
                birth: formdata.birth,
                age: Number(formdata.age),
                gender: formdata.gender,
                city: formdata.city,
                email: formdata.email,
                phone: formdata.phone,
                role: formdata.role,
                salary: Number(formdata.salary),
                hireDate: formdata.hireDate.toString(),
                filename: data.fileName,
                url: data.url
            };

            console.log(formDataq);

            const resp = await fetch(`/api/employee/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formDataq),
            });

            if (resp.ok) {
                alert("Employee Updated Successfully!");
                router.push("/dashboard/employee");
            } else {
                alert("Error updating employee");
            }
        }
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Headers toggle={() => setOpen(!open)} />
            <div className="flex flex-1 pt-[70px] overflow-hidden">
                <Sidebars open={open} />
                <div className={`flex-1 flex flex-col transition-all duration-300 bg-gray-200
                             ${open ? "ml-[260px]" : "ml-[0px]"}`}>

                    <div className="flex-1 overflow-auto px-2 py-6 mb-12">

                        {/* Back Button */}
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /><span>Back to Employee</span></button>

                        <div className="flex flex-col bg-white shadow-lg rounded-xl mx-auto">
                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Employee Edit Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">First Name</label>
                                        <input type="text"
                                            id="firstname"
                                            value={formdata.firstname}
                                            name="firstname"
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Last Name</label>
                                        <input type="text"
                                            id="lastname"
                                            value={formdata.lastname}
                                            name="lastname"
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Birth:</label>
                                        <input type="date"
                                            id="birth"
                                            value={formdata.birth}
                                            name="birth"
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Age:</label>
                                        <input type="number"
                                            id="age"
                                            value={formdata.age}
                                            name="age"
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Gender:</label>
                                        <select
                                            id="gender"
                                            value={formdata.gender}
                                            name="gender"
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded">
                                            <option value="">-- Select Gender --</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="font-semibold">City</label>
                                        <input type="text"
                                            id="city"
                                            value={formdata.city}
                                            name="city"
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Email</label>
                                        <input type="email"
                                            id="email"
                                            value={formdata.email}
                                            name="email"
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Phone</label>
                                        <input type="number"
                                            id="phone"
                                            value={formdata.phone}
                                            name="phone"
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded" />
                                    </div>

                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">Role</label>
                                        <input type="text"
                                            id="role"
                                            value={formdata.role}
                                            name="role"
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Salary</label>
                                        <input type="number"
                                            id="salary"
                                            value={formdata.salary}
                                            name="salary"
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold">HireDate</label>
                                        <input type="date"
                                            id="hireDate"
                                            value={formdata.hireDate}
                                            name="hireDate"
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded" />
                                    </div>
                                    <div>
                                        <label className="font-semibold">Upload Image</label>
                                        <input type="file"
                                            accept="image/*"
                                            className="border p-2 w-full rounded"
                                            onChange={handleFileChange} />
                                    </div>
                                </div>
                                {/* Update & Cancel Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/employee" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded hover:bg-blue-700 transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold hover:bg-blue-700 transition mr-2">
                                        Update Employee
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