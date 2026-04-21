"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface Salary {
    _id: string;
    employeeId: Employee;
    salary: number;
    status: string;
}

interface Employee {
    _id: string;
    firstname: string;
    lastname: string;
}

export default function salaryEdit() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [open, setOpen] = useState(true);
    // const salaryId = params?.id as string;
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [salaryData, setSalaryData] = useState<Salary | null>(null);
    const [formData, setFormData] = useState({
        employeeId: "",
        salary: "",
        status: "",
    });

    // const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (id) {
            fetchSalary();
            fetchEmployee();
        }
    }, [id])

    const fetchSalary = async () => {
        try {
            // setLoading(true);
            const res = await fetch(`/api/salary/${id}`);
            const data = await res.json();

            if (data.success && data.data) {
                const sal = data.data;
                setSalaryData(sal);

                const employeeId = typeof sal.employeeId === 'object' && sal.employeeId?._id
                    ? sal.employeeId._id
                    : typeof sal.employeeId === 'string'
                        ? sal.employeeId
                        : "";


                setFormData({
                    employeeId: employeeId,
                    salary: sal.salary || 0,
                    status: sal.status || "",
                });
            }
        } catch (err) {
            console.error("Error fetching salary:", err);
        }
    };

    const fetchEmployee = async () => {
        try {
            const res = await fetch("/api/employee?dropdown");
            const data = await res.json();
            // console.log(data.data);
            if (data.success && data.data) {
                setEmployees(data.data)
            }
        } catch (err) {
            console.error("Error fetching employees:", err);
        }
    };
    // const getData = async () => {
    //     const respo = await fetch(`/api/employees/${id}`)
    //     // console.log("dad", respo.json);
    //     const data = await respo.json();
    //     console.log("Fetched Data:", data);

    //     const salaryData: Salary = data.data;

    //     setFormData({
    //         salary: salaryData.salary.toString(),
    //         status: salaryData.status || "",
    //     })
    // }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const data = {
            employeeId: formData.employeeId,
            salary: Number(formData.salary),
            status: formData.status
        }
        console.log(data);

        const res = await fetch(`/api/salary/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        if (res.ok) {
            alert("Salary Updated Successfully!");
            router.push("/salary");
        } else {
            alert("Error updating salary");
        }
    };
    //  setFormData ({
    //     salary: 
    //  })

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

                    <div className="flex-1 overflow-auto py-6 px-2 mb-12">

                        {/* Back Button */}
                        <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Salary</span></button>


                        <div className="flex flex-col bg-white shadow-lg rounded-2xl mx-auto">

                            <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Salary Edit Form</h1>

                            <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                                {/* Employee Id */}
                                <div>
                                    <label className="font-semibold">Employee ID:</label>
                                    <select
                                        id="employeeId"
                                        value={formData.employeeId}
                                        name="employeeId"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Employee Name</option>
                                        {employees.map((ep) => (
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
                                        value={formData.salary}
                                        name="salary"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange} />
                                </div>

                                {/* Status */}
                                <div>
                                    <label className="font-semibold">Status:</label>
                                    <input
                                        type="text"
                                        id="status"
                                        value={formData.status}
                                        name="status"
                                        className="w-full border p-2 rounded"
                                        onChange={handleChange} />
                                </div>

                                {/* Submit Button */}
                                <div className="gap-4 flex justify-end">
                                    <Link href="/dashboard/salary" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded transition ml-2">
                                        Cancel
                                    </Link>
                                    <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold transition mr-2">
                                        Update Salary
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <Footer open={open} />
            </div>
        </div>
    )
}