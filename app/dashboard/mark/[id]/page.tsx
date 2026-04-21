"use client"

import Footer from "@/componet/footer";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

interface Mark {
  _id: string;
  studentId: string;
  roomId: string;
  gujrati: number;
  hindi: number;
  english: number;
  ss: number;
  science: number;
  math: number;
  total: number;
  grade: string;
}

interface Room {
  _id: string;
  roomname: string;
}

interface Student {
  _id: string;
  firstname: string;
  lastname: string;
}

// interface Subject {
//     _id: string;
//     subjectname: string;
// }

export default function MarkEdit() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const [open, setOpen] = useState(true);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [markData, setMarkData] = useState<Mark[]>([]);
  const [formdata, setFormData] = useState({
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


  useEffect(() => {
    if (id) {
      fetchMark();
      fetchStudent();
      fetchRoom()
    }
  }, [id]);

  useEffect(() => {
    const gujrati = Number(formdata.gujrati);
    const hindi = Number(formdata.hindi);
    const english = Number(formdata.english);
    const ss = Number(formdata.ss);
    const science = Number(formdata.science);
    const math = Number(formdata.math);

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
  }, [formdata.gujrati, formdata.hindi, formdata.english, formdata.ss, formdata.science, formdata.math]);
  // const route = useRouter();

  // const getData = async () => {
  //     const respo = await fetch("/api/mark")
  //     // console.log("dad", respo.json);
  //     const data = await respo.json();
  //     console.log(data.data)
  //     setMark(data.data)
  // }

  const fetchMark = async () => {
    try {
      const res = await fetch(`/api/mark/${id}`);
      const data = await res.json();

      if (data.success && data.data) {
        const mar = data.data;
        setMarkData(mar);

        const studentId = typeof mar.studentId === 'object' && mar.studentId?._id
          ? mar.studentId._id
          : typeof mar.studentId === 'string'
            ? mar.studentId
            : '';

        const roomId = typeof mar.roomId === 'object' && mar.roomId?._id
          ? mar.roomId._id
          : typeof mar.roomId === 'string'
            ? mar.roomId
            : '';

        setFormData({
          studentId: studentId,
          roomId: roomId,
          gujrati: mar.gujrati || 0,
          hindi: mar.hindi || 0,
          english: mar.english || 0,
          ss: mar.ss || 0,
          science: mar.science || 0,
          math: mar.math || 0,
          total: mar.total || 0,
          percentage: mar.percentage || 0,
          grade: mar.math || "",

        })
      }
    } catch (error) {
      console.error("Error fetching fees data:", error);
    }
  };

  const fetchStudent = async () => {
    try {
      const res = await fetch('/api/student?dropdown');
      const data = await res.json();

      if (data.success && data.data) {
        setStudents(data.data);
      }
    } catch (error) {
      console.error("Error fetching student data:", error);
    }
  };

  const fetchRoom = async () => {
    try {
      const res = await fetch('/api/room/dropdown');
      const data = await res.json();

      if (data.success && data.data) {
        setRooms(data.data);
      }
    } catch (error) {
      console.error("Error fetching room data:", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = {
      studentId: formdata.studentId,
      roomId: formdata.roomId,
      gujrati: Number(formdata.gujrati),
      hindi: Number(formdata.hindi),
      english: Number(formdata.english),
      ss: Number(formdata.ss),
      science: Number(formdata.science),
      math: Number(formdata.math),
      total: Number(formdata.total),
      percentage: Number(formdata.percentage),
      grade: formdata.grade,
    }
    console.log(formData);

    const res = await fetch(`/api/mark/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      alert("Mark updated successfully");
      router.push('/dashboard/mark');
    } else {
      alert("Failed to update Mark");
    }
  };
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

          <div className="flex-1 overflow-auto px-2 py-6 mb-12">

            {/* Back Button */}
            <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Mark</span></button>

            <div className="flex flex-col bg-white shadow-lg rounded-xl mx-auto">

              <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Mark Edit Form</h1>

              <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                {/* Student Id */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold">StudentId:</label>
                    <select
                      id="studentId"
                      value={formdata.studentId}
                      name="studentId"
                      className="w-full border p-2 rounded"
                      onChange={handleChange}>
                      <option value=""> Select Student Name </option>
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
                      value={formdata.roomId}
                      name="roomId"
                      className="w-full border p-2 rounded"
                      onChange={handleChange}>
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
                      value={formdata.gujrati}
                      name="gujrati"
                      className="w-full border p-2 rounded"
                      onChange={handleChange} />
                  </div>
                  {/* Hindi */}
                  <div>
                    <label className="font-semibold">Hindi:</label>
                    <input
                      type="number"
                      id="hindi"
                      value={formdata.hindi}
                      name="hindi"
                      className="w-full border p-2 rounded"
                      onChange={handleChange} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* English */}
                  <div>
                    <label className="font-semibold">English:</label>
                    <input
                      type="number"
                      id="english"
                      value={formdata.english}
                      name="english"
                      className="w-full border p-2 rounded"
                      onChange={handleChange} />
                  </div>
                  {/* Social Science */}
                  <div>
                    <label className="font-semibold">Social Science:</label>
                    <input
                      type="number"
                      id="ss"
                      value={formdata.ss}
                      name="ss"
                      className="w-full border p-2 rounded"
                      onChange={handleChange} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {/* Science */}
                  <div>
                    <label className="font-semibold">Science:</label>
                    <input
                      type="number"
                      id="science"
                      value={formdata.science}
                      name="science"
                      className="w-full border p-2 rounded"
                      onChange={handleChange} />
                  </div>
                  {/* Math */}
                  <div>
                    <label className="font-semibold">Math:</label>
                    <input
                      type="number"
                      id="math"
                      value={formdata.math}
                      name="math"
                      className="w-full border p-2 rounded"
                      onChange={handleChange} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {/* Grade */}
                  <div>
                    <label className="font-semibold">Total:</label>
                    <input
                      type="number"
                      id="total"
                      value={formdata.total}
                      name="total"
                      className="w-full border p-2 rounded"
                      onChange={handleChange} />
                  </div>
                  {/* Grade */}
                  <div>
                    <label className="font-semibold">Percentage:</label>
                    <input
                      type="number"
                      id="percentage"
                      value={formdata.percentage}
                      name="percentage"
                      className="w-full border p-2 rounded"
                      onChange={handleChange} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {/* Grade */}
                  <div>
                    <label className="font-semibold">Grade:</label>
                    <input
                      type="text"
                      id="grade"
                      value={formdata.grade}
                      name="grade"
                      className="w-full border p-2 rounded"
                      onChange={handleChange} />
                  </div>
                </div>


                {/* Update & Cancel Button */}
                <div className="gap-4 flex justify-end">
                  <Link href="/dashboard/mark" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded hover:bg-blue-700 transition ml-2">
                    Cancel
                  </Link>
                  <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold hover:bg-blue-700 transition mr-2">
                    Update Mark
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