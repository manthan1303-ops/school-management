"use client"

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { DeleteIcon, Edit2Icon, ViewIcon } from "lucide-react";
import Footer from "@/componet/footer";
import { IoArrowBack } from "react-icons/io5";
import Sidebars from "@/componet/sidebar";
import Headers from "@/componet/header";
import { ConfirmModal } from "@/componet/ui/confirm";

interface StudentInfo {
  _id: string;
  firstname: string;
  lastname: string;
}

interface RoomInfo {
  _id: string;
  roomname: string;
}

interface Mark {
  _id: string;
  studentId: StudentInfo;
  roomId: RoomInfo;
  gujrati: number;
  hindi: number;
  english: number;
  ss: number;
  science: number;
  math: number;
  total: number;
  percentage: number;
  grade: string;
}

export default function MarkAdd() {
  const router = useRouter();
  const [mark, setMark] = useState<Mark[]>([]);
  const [] = useState<string>("");
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [selectedMark, setSelectMark] = useState<Mark | null>(null);
  const [open, setOpen] = useState(true);


  useEffect(() => {
    getData();
  }, []);

  // const route = useRouter();

  const getData = async () => {
    const respo = await fetch("/api/mark")
    // console.log("dad", respo.json);
    const data = await respo.json();
    console.log(data.data)
    setMark(data.data)
  }


  const handleDelete = async () => {

    const resp = await fetch(`/api/mark/${selectedMark?._id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" }

    })
    console.log({ resp })

    if (resp.ok) {
      getData()
    }
    setDeleteConfirmOpen(false);
    setSelectMark(null);
  }


  return (
    <div className="min-h-screen flex flex-col">

      <Headers toggle={() => setOpen(!open)} />

      <div className="flex flex-1 pt-[70px] overflow-hidden">

        <Sidebars open={open} />

        <div className={`flex-1 flex flex-col transition-all duration-300 bg-gray-200
                 ${open ? "ml-[260px]" : "ml-[0px]"}`}>


          <div className="sticky flex mx-4">
            <button onClick={() => router.back()} className="bg-blue-600 text-white font-bold rounded-full p-1 my-7 hover:bg-black"><IoArrowBack size={30} /></button>

            <h1 className="flex flex-col text-[24px] font-semibold justify-center items-center m-auto border-b-4">Mark Details</h1>

            <button
              className="flex font-bold text-white items-center gap-2 rounded-md px-4 my-7 mx-4 hover:bg-black hover:text-white pl-auto bg-blue-600"
              onClick={() => router.push("/dashboard/mark/add")}
            >
              <FaPlus />
              <span>Add Mark</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-scroll max-h-[530px] mx-3 border-1 border-gray-200 bg-white rounded-md text-black">

            <table className="border-collapse w-full bg-white border-b-2 border-gray-300">
              <thead className="sticky top-0 bg-gray-50 z-10 border-b-2 border-gray-300">
                <tr className="font-semibold ">
                  <th className="p-2 border-r-2 w-auto border-gray-300">Sr.No</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">Student</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">Room</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">Gujrati</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">Hindi</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">English</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">Social Science</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">Science</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">Mathematics</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">Total</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">Percentage</th>
                  <th className="p-2 border-r-2 w-auto border-gray-300">Grade</th>
                  <th className="p-2">Action</th>
                </tr>
              </thead>
              <tbody className="font-semibold">
                {mark.map((dir, i) => (
                  <tr key={i}>
                    <td className="p-2 text-center border-r-2 border-gray-300">{i + 1}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir?.studentId?.firstname} {dir?.studentId?.lastname}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir?.roomId?.roomname}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir.gujrati}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir.hindi}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir.english}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir.ss}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir.science}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir.math}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir.total}</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{Number(dir.percentage).toFixed(2)}%</td>
                    <td className="p-2 text-center border-r-2 border-gray-300">{dir.grade}</td>
                    <td className="border-l-2 border-gray-300">
                      {/* button delete and edit */}
                      <div className="flex justify-center gap-2">
                        <Link
                          className="p-2 text-blue-500 font-bold  hover:"
                          href={`/director/mark/${dir._id}`}
                        >
                          View
                        </Link>

                        <Link className="p-2 text-green-600 font-bold  hover:" href={`/dashboard/mark/${dir._id}`}>Edit</Link>

                        <button className="p-2 text-red-600 font-bold  hover:"
                          onClick={() => {
                            setSelectMark(dir);
                            setDeleteConfirmOpen(true);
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
        title="Dlete Mark"
        message={`Are you sure you want to delete the mark "${selectedMark?.studentId?.firstname} ${selectedMark?.studentId?.lastname}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirmOpen(false)}
        confirmText="Confirm"
        cancelText="Cancel"
      />
    </div >
  );
}
