"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface SchoolInfo {
  _id: string;
  schoolname: string;
}

interface SubjectInfo {
  _id: string;
  subjectname: string;
}

export default function StudentPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [school, setSchool] = useState<SchoolInfo[]>([]);
  const [subject, setSubject] = useState<SubjectInfo[]>([]);
  const [open, setOpen] = useState(true);
  const [tecData, setFormData] = useState({
    firstname: "",
    lastname: "",
    age: "",
    birth: "",
    gender: "",
    address: "",
    phone: "",
    eduction: "",
    subjectId: "",
    schoolId: "",
    filename: "",
  });
  const [success, setSuccess] = useState<boolean>(false);


  useEffect(() => {
    getDropdownlist();
  }, []);

  const getDropdownlist = async () => {
    const respo = await fetch("/api/school/dropdown")
    // console.log("dad", respo.json);
    const data = await respo.json();
    console.log(data.data)
    setSchool(data.data)
  }

  useEffect(() => {
    getDropDownlist();
  }, []);

  const getDropDownlist = async () => {
    const respo = await fetch("/api/subject/dropdown")
    // console.log("dad", respo.json);
    const data = await respo.json();
    console.log(data.data)
    setSubject(data.data)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  }

  const handleChangeTeacher = (field: string, value: string) => {
    setFormData((prev) =>
      ({ ...prev, [field]: value }));
  }


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert("Please select a image first!");

    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch("/api/teacheru", {
      method: "POST",
      body: formData,
    });


    const data = await res.json();
    if (data.success) {


      const resp = await fetch('/api/teacher', {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstname: tecData.firstname,
          lastname: tecData.lastname,
          age: tecData.age,
          birth: tecData.birth.toString(),
          eduction: tecData.eduction,
          gender: tecData.gender,
          address: tecData.address,
          phone: tecData.phone.toString(),
          filename: data.fileName,
          url: data.url,
          subjectId: tecData.subjectId,
          schoolId: tecData.schoolId,
        }),
      })
      console.log(resp)
      if (resp.ok) {
        setSuccess(true)
        router.push("/dashboard/teacher")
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

        <div className={`flex-1 flex flex-col transition-all duration-300 bg-gray-200 ${open ? "ml-[260px]" : "ml-[0px]"}`}>

          <div className="flex-1 overflow-auto py-6 px-2 mb-12">

            {/* Back Button */}
            <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /><span>Back to Teacher</span></button>


            <div className="flex flex-col bg-white shadow-lg rounded-2xl mx-auto">

              <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Teacher Add Form</h1>

              <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold">Firstname:</label>
                    <input
                      type="text"
                      id="firstname"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeTeacher("firstname", e.target.value)
                      }} />
                  </div>
                  <div>
                    <label className="font-semibold">Lastname:</label>
                    <input
                      type="text"
                      id="lastname"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeTeacher("lastname", e.target.value)
                      }} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold">Birth:</label>
                    <input
                      type="date"
                      id="birth"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeTeacher("birth", e.target.value)
                      }} />
                  </div>
                  <div>
                    <label className="font-semibold">Age:</label>
                    <input
                      type="number"
                      id="age"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeTeacher("age", e.target.value)
                      }} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold">Eduction:</label>
                    <input
                      type="text"
                      id="eduction"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeTeacher("eduction", e.target.value)
                      }} />
                  </div>
                  <div>
                    <label className="font-semibold block">Gender:</label>
                    <select id="gender" onChange={(e) => { handleChangeTeacher("gender", e.target.value) }} className="w-full p-2 rounded">
                      <option value="">-- Select Gender --</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold">Address:</label>
                    <input
                      id="address"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeTeacher("address", e.target.value)
                      }}
                    />
                  </div>
                  <div>
                    <label className="font-semibold">Phone:</label>
                    <input
                      type="number"
                      id="phone"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeTeacher("phone", e.target.value)
                      }} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">

                  <div>
                    <label htmlFor="schoolId" className="font-semibold">School Name:</label>
                    <select
                      id="schoolId"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeTeacher("schoolId", e.target.value)
                      }}
                    >
                      <option value=""> Select School Name</option>
                      {school.map((sc) => (
                        <option key={sc._id} value={sc._id}>
                          {sc.schoolname}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="subjectId" className="font-semibold">Subject Name:</label>
                    <select
                      id="subjectId"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeTeacher("subjectId", e.target.value)
                      }}
                    >
                      <option value=""> Select Subject Name</option>
                      {subject.map((su) => (
                        <option key={su._id} value={su._id}>
                          {su.subjectname}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="">

                  <div>
                    <label className="font-semibold">Select Image:</label>

                    {/* Image Input */}
                    <input
                      type="file"
                      accept="image/*"
                      // onChange={handleChange}
                      className="w-full border p-2 rounded"
                      onChange={handleChange}
                    />
                  </div>
                </div>
                {/* Submit Button */}
                <div className="gap-4 flex justify-end">
                  <Link href="/dashboard/teacher" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded transition ml-2">
                    Cancel
                  </Link>
                  <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold transition mr-2">
                    Create Teacher
                  </button>
                </div>
              </form>

              {success && <p className="text-green-600 mt-4 font-semibold">Form submitted successfully ✅</p>}
            </div>
          </div>
        </div>
        <Footer open={open} />
      </div>
    </div>
  )
}
