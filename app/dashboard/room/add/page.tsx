
"use client"

import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";

// interface studentDetail {
//   _id: string;
//   name: string;
// }

interface SchoolInfo {
  _id: string;
  schoolname: string;
}

interface TeacherInfo {
  _id: string;
  name: string;
}

export default function RoomAdd() {
  const router = useRouter();
  const [school, setSchool] = useState<SchoolInfo[]>([]);
  const [teacher, setTeacher] = useState<TeacherInfo[]>([]);
  const [open, setOpen] = useState(true);
  const [roomData, setFormData] = useState({
    schoolId: "",
    roomname: "",
    teacherId: "",
    totalstudents: "",
  });

  const [success, setSuccess] = useState<boolean>(false);
  //   const [filename, setFilename] = useState<string>("")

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
    const respos = await fetch("/api/teacher/dropdown")
    // console.log("dad", respo.json);
    const data = await respos.json();
    console.log(data.data)
    setTeacher(data.data)
  }

  const handleChangeRoom = (field: string, value: string) => {
    setFormData((prev) =>
      ({ ...prev, [field]: value }));
  }

  // const handleChangeName = (value: string) => {
  //   if (value) {
  //     setRoomname(value)
  //   }
  // }

  // const handleChangeStudent = (value: string) => {
  //   if (value) {
  //     setStudentId(value)
  //   }
  // }

  // const handleChangeTeacher = (value: string) => {
  //   if (value) {
  //     setTeacherId(value)
  //   }
  // }

  // const handleChangeTotalStudent = (value: number) => {
  //   if (value) {
  //     setTotalStudent(value)
  //   }
  // }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch('/api/room', {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        schoolId: roomData.schoolId,
        roomname: roomData.roomname,
        teacherId: roomData.teacherId,
        totalstudents: roomData.totalstudents
      }),
    })
    console.log(res)
    const result = await res.json()
    if (res.ok) {
      setSuccess(true)
      router.push("/dashboard/room")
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
            <button onClick={() => router.back()} className="flex font-bold text-white items-center justify-end gap-2 rounded-md mb-5 mx-4 px-4 py-2 hover:bg-black hover:text-white pl-auto bg-blue-600 "><IoArrowBack size={30} /> <span>Back to Room</span></button>


            <div className="flex flex-col bg-white shadow-lg rounded-2xl mx-auto">

              <h1 className="flex text-2xl border rounded-t-2xl font-bold bg-blue-600 text-white mb-6 border-b-2 p-6">Room Add Form</h1>

              <form onSubmit={handleSubmit} className="w-full space-y-4 px-6 pb-6">
                {/* School Id */}
                <div>
                  <label className="font-semibold">School ID:</label>
                  <select
                    id="schoolId"
                    className="w-full border p-2 rounded"
                    onChange={(e) => {
                      handleChangeRoom("schoolId", e.target.value)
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
                {/* Room Name */}
                <div>
                  <label className="font-semibold">Room Name:</label>
                  <input
                    type="text"
                    id="roomname"
                    className="w-full border p-2 rounded"
                    onChange={(e) => {
                      handleChangeRoom("roomname", e.target.value)
                    }} />
                </div>
                <div>
                  <label className="font-semibold">Teacher ID:</label>
                  <select
                    id="teacherId"
                    className="w-full border p-2 rounded"
                    onChange={(e) => {
                      handleChangeRoom("teacherId", e.target.value)
                    }}
                  >
                    <option value="">Select Teacher Name</option>
                    {teacher.map((te) => (
                      <option key={te._id} value={te._id}>
                        {te.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold">Total Student:</label>
                  <input
                    type="number"
                    id="totalstudents"
                    className="w-full border p-2 rounded"
                    onChange={(e) => {
                      handleChangeRoom("totalstudents", e.target.value)
                    }} />
                </div>

                {/* Submit Button */}
                <div className="gap-4 flex justify-end">
                  <Link href="/dashboard/room" className=" bg-white border-1 font-bold text-black py-2 px-2 rounded transition ml-2">
                    Cancel
                  </Link>
                  <button type="submit" className=" bg-blue-600 text-white py-2 px-2 rounded font-bold transition mr-2">
                    Create Room
                  </button>
                </div>
              </form>

              {success && (
                <div className="mt-6">
                  <p className="text-green-600 mb-2">Uploaded successfully!</p>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


{/* // <div className="flex">
//           <label htmlFor="studentId" className="text-white font-bold flex-col pt-2 ml-1">Student ID:</label> */}
{/* //           <select
//             id="studentId"
//             className=" width m-2 rounded-md bg-white text-black"
//             onChange={(e) => {
//               handleChangeStudent(e.target.value)
//             }}
//           >
//             <option value=""> Select Student Name</option>
//             {student.map((st) => (
//               <option key={st._id} value={st._id}>
//                 {st.name}
//               </option>
//             ))}
//           </select> */}
{/* //         </div> */ }