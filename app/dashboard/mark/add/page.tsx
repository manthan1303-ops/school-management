"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface StudentInfo {
  _id: string;
  firstname: string;
  lastname: string;
}

interface RoomInfo {
  _id: string;
  roomname: string;
}

export default function MarkPage() {
  const router = useRouter();
  const [rooms, setRooms] = useState<RoomInfo[]>([]);
  const [students, setStudents] = useState<StudentInfo[]>([]);
  const [open, setOpen] = useState(true);
  const [markData, setFormData] = useState({
    studentId: "",
    roomId: "",
    gujrati: "",
    hindi: "",
    english: "",
    ss: "",
    science: "",
    math: "",
    total: "",
    percentage: "",
    grade: ""
  });
  const [success, setSuccess] = useState<boolean>(false);

  //   const [filename, setFilename] = useState<string>("")


  useEffect(() => {
    getDropdownlist();
  }, []);

  const getDropdownlist = async () => {
    const respo = await fetch("/api/student/dropdown")
    // console.log("dad", respo.json);
    const data = await respo.json();
    console.log(data.data)
    setStudents(data.data)
  }

  useEffect(() => {
    const gujrati = Number(markData.gujrati);
    const hindi = Number(markData.hindi);
    const english = Number(markData.english);
    const ss = Number(markData.ss);
    const science = Number(markData.science);
    const math = Number(markData.math);

    const total = gujrati + hindi + english + ss + science + math;

    const perc = (Number(total / 600) * 100);
    let grade: string;

    if (perc >= 90) {
      grade = 'A+';
    } else if (perc >= 80) {
      grade = 'A';
    } else if (perc >= 70) {
      grade = 'B';
    } else if (perc >= 60) {
      grade = 'C'
    } else if (perc > 50) {
      grade = 'D';
    } else {
      grade = 'F';
    }

    setFormData(prev => ({
      ...prev,
      total: String(total),
      percentage: String(perc.toFixed(2)),
      grade: String(grade)
    }));
  }, [markData.gujrati, markData.hindi, markData.english, markData.ss, markData.science, markData.math]);

  useEffect(() => {
    getDropDownlist();
  }, []);

  const getDropDownlist = async () => {
    const respos = await fetch("/api/room/dropdown")
    // console.log("dad", respo.json);
    const data = await respos.json();
    console.log(data.data)
    setRooms(data.data)
  }

  const handleChangeMark = (field: string, value: string) => {
    setFormData((prev) =>
      ({ ...prev, [field]: value }));
  }

  // const handleChangeTeacher = (value: string) => {
  //   if (value) {
  //     setSubjectId(value)
  //   }
  // }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const total = markData.gujrati + markData.hindi + markData.english + markData.ss + markData.science + markData.math;

    const res = await fetch('/api/mark', {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        studentId: markData.studentId,
        roomId: markData.roomId,
        gujrati: markData.gujrati,
        hindi: markData.hindi,
        english: markData.english,
        ss: markData.ss,
        science: markData.science,
        math: markData.math,
        // total: total,
        // grade: markData.grade,
      }),
    })
    console.log(res)
    const result = await res.json()
    if (res.ok) {
      setSuccess(true)
      router.push("/dashboard/mark");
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
            <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Mark</span></button>

            <div className="flex flex-col bg-white shadow-lg rounded-2xl mx-auto">

              <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Mark Add Form</h1>

              <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">

                {/* Student Id */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold">Student ID:</label>
                    <select
                      id="studentId"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeMark("studentId", e.target.value)
                      }}
                    >
                      <option value=""> Select Student Name</option>
                      {students.map((st) => (
                        <option key={st._id} value={st._id}>
                          {st.firstname} {st.lastname}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold">RoomId:</label>
                    <select
                      id="roomId"
                      name="roomId"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeMark("roomId", e.target.value)
                      }}>
                      <option value="">Select Room</option>
                      {rooms.map((rt) => (
                        <option key={rt._id} value={rt._id}>
                          {rt.roomname}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Gujrati */}
                  <div>
                    <label className="font-semibold">Gujrati:</label>
                    <input
                      type="number"
                      id="gujrati"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeMark("gujrati", e.target.value)
                      }} />
                  </div>
                  {/* Hindi */}
                  <div>
                    <label className="font-semibold">Hindi:</label>
                    <input
                      type="number"
                      id="hindi"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeMark("hindi", e.target.value)
                      }} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* English */}
                  <div>
                    <label className="font-semibold">English:</label>
                    <input
                      type="number"
                      id="english"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeMark("english", e.target.value)
                      }} />
                  </div>
                  {/* Social Science */}
                  <div>
                    <label className="font-semibold">Social Science:</label>
                    <input
                      type="number"
                      id="ss"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeMark("ss", e.target.value)
                      }} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {/* Science */}
                  <div>
                    <label className="font-semibold">Science:</label>
                    <input
                      type="number"
                      id="science"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeMark("science", e.target.value)
                      }} />
                  </div>
                  {/* Math */}
                  <div>
                    <label className="font-semibold">Math:</label>
                    <input
                      type="number"
                      id="math"
                      className="w-full border p-2 rounded"
                      onChange={(e) => {
                        handleChangeMark("math", e.target.value);
                      }} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {/* Grade */}
                  <div>
                    <label className="font-semibold">Total:</label>
                    <input
                      type="number"
                      id="total"
                      value={markData.total}
                      className="w-full border p-2 rounded"
                    onChange={(e) => {
                      handleChangeMark("total", e.target.value)
                    }}
                    />
                  </div>
                  <div>
                    <label className="font-semibold">Percentage:</label>
                    <input
                      type="number"
                      id="percentage"
                      value={markData.percentage}
                      className="w-full border p-2 rounded"
                    onChange={(e) => {
                      handleChangeMark("percentage", e.target.value)
                    }}
                    />
                  </div>

                </div>
                <div className="grid grid-cols-2 gap-4">
                  {/* Grade */}
                  <div>
                    <label className="font-semibold">Grade:</label>
                    <input
                      type="text"
                      id="grade"
                      value={markData.grade}
                      className="w-full border p-2 rounded"
                    onChange={(e) => {
                      handleChangeMark("grade", e.target.value)
                    }} 
                    />
                  </div>
                </div>


                {/* Submit Button */}
                <div className="gap-4 flex justify-end">
                  <Link href="/dashboard/mark" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded transition ml-2">
                    Cancel
                  </Link>
                  <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold transition mr-2">
                    Create Director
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
  );
}
