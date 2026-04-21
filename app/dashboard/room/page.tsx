"use client"

// import mongoose from "mongoose";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { DeleteIcon, Edit2Icon, ViewIcon } from "lucide-react";
import Headers from "@/componet/header";
import Sidebars from "@/componet/sidebar";
import { IoArrowBack } from "react-icons/io5";
import Footer from "@/componet/footer";
import { ConfirmModal } from "@/componet/ui/confirm";

interface TeacherInfo {
  _id: string;
  firstname: string;
  lastname: string;
}

interface SchoolInfo {
  _id: string;
  schoolname: string;
}

interface Room {
  _id: string;
  schoolId: SchoolInfo;
  roomname: string;
  teacherId: TeacherInfo;
  totalstudents: number;
  // studentId: mongoose.Types.ObjectId[];
}

export default function RoomPage() {
  const router = useRouter();
  const [room, setClass] = useState<Room[]>([]);
  const [] = useState<string>("");
  const [open, setOpen] = useState(true);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [selectedRoom, setSelectRoom] = useState<Room | null>(null);

  useEffect(() => {
    getData();
  }, []);
  const route = useRouter();

  const getData = async () => {
    const respo = await fetch("/api/room")
    // console.log("dad", respo.json);
    const data = await respo.json();
    console.log(data.data)
    setClass(data.data)
  }



  const handleDelete = async () => {

    const respo = await fetch(`/api/room/${selectedRoom?._id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" }
    })
    console.log({ respo })

    if (respo.ok) {
      getData()
    }
    setSelectRoom(null);
    setDeleteConfirmOpen(false);
  }


  return (
    <div className="min-h-screen flex flex-col">

      <Headers toggle={() => setOpen(!open)} />

      <div className="flex flex-1 pt-[70px] overflow-hidden">

        <Sidebars open={open} />

        <div className={`flex-1 flex flex-col transition-all duration-300 bg-gray-200 ${open ? "ml-[260px]" : "ml-[0px]"}`}>


          <div className="sticky flex mx-4">
            <button onClick={() => router.back()} className="bg-blue-600 text-white font-bold rounded-full p-1 my-7 hover:bg-black"><IoArrowBack size={30} /></button>

            <h1 className="flex flex-col text-[24px] font-semibold justify-center items-center m-auto border-b-4">Room Details</h1>

            <button
              className="flex font-bold text-white items-center gap-2 rounded-md px-4 my-7 mx-4 hover:bg-black hover:text-white pl-auto bg-blue-600"
              onClick={() => router.push("/dashboard/room/add")}
            >
              <FaPlus />
              <span>Add Room</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-scroll max-h-[530px] mx-3 border-1 border-gray-200 bg-white rounded-md text-black">

            <table className="border-collapse border-b-2 w-full bg-white border-gray-300">
              <thead className="sticky top-0 bg-gray-50 z-10 border-b-2 border-gray-300">
                <tr className="font-semibold">
                  <th className="p-2 border-r-2 w-auto border-gray-300">Sr.No</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">School</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">Roomname</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">TeacherId</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">TotalStudents</th>
                  <th className="p-2 w-50">Action</th>
                </tr>
              </thead>
              <tbody className="font-semibold">
                {room.map((dir, i) => (
                  <tr key={i}>
                    <td className="p-2 text-center border-r-2 border-gray-300">{i + 1}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir.schoolId.schoolname}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir.roomname}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir.teacherId.firstname} {dir.teacherId.lastname}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir.totalstudents}</td>

                    <td className="border-l-2 border-gray-300">
                      {/* button delete and edit */}
                      <div className="flex justify-center gap-2">
                        <Link
                          className="p-2 text-blue-500 font-bold  hover:"
                          href={`/room/view/${dir._id}`}
                        >
                          View
                        </Link>

                        <Link className="p-2 text-green-600 font-bold  hover:" href={`/dashboard/room/${dir._id}`}>Edit</Link>

                        <button className="p-2 text-red-600 font-bold  hover:"
                          onClick={() => {
                            setSelectRoom(dir); setDeleteConfirmOpen(true);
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
        title="Delete Room"
        message={`Are you sure you want to delete the room "${selectedRoom?.roomname}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirmOpen(false)}
        cancelText="Cancel"
        confirmText="Confirm"
      />
    </div>
  );
}
