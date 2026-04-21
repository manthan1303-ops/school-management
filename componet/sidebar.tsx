// import { useRouter } from "next/router";

import { useRouter } from "next/navigation";
import Main from "./main";
import { useEffect, useState } from "react";

export default function Sidebars({ open }: { open: boolean }) {
    const router = useRouter();
    const [userEmail, setUserEmail] = useState("");

    useEffect(() => {
            const name = sessionStorage.getItem("userEmail");
            
    
            setUserEmail(name || "");   
        }, []);

    return (

        <div className={`fixed top-[55px] left-0 h-screen
      bg-white text-gray-600 pt-6 transition-all duration-300
      overflow-y-auto z-40
      ${open ? "w-[260px]" : "w-0"}`}>
            <ul className="ml-2">

                {userEmail == "SuperAdmin@techecy.com" &&
                    <li
                        onClick={() => router.push("/dashboard/director")}
                        className="w-full text-left font-bold p-2 rounded-md cursor-pointer hover:bg-black hover:text-white transition"
                    >
                        Director
                    </li>
                }


                {userEmail == "SuperAdmin@techecy.com" &&
                    < li
                        onClick={() => router.push("/dashboard/school")}
                        className="w-full text-left font-bold p-2 rounded-md cursor-pointer hover:bg-black hover:text-white transition"
                    >
                        School
                    </li>
                }


                <li
                    onClick={() => router.push("/dashboard/library")}
                    className="w-full text-left font-bold p-2 rounded-md cursor-pointer hover:bg-black hover:text-white transition"
                >
                    Library
                </li>

                <li
                    onClick={() => router.push("/dashboard/subject")}
                    className="w-full text-left font-bold p-2 rounded-md cursor-pointer hover:bg-black hover:text-white transition"
                >
                    Subject
                </li>

                <li
                    onClick={() => router.push("/dashboard/teacher")}
                    className="w-full text-left font-bold p-2 rounded-md cursor-pointer hover:bg-black hover:text-white transition"
                >
                    Teacher
                </li>

                <li
                    onClick={() => router.push("/dashboard/room")}
                    className="w-full text-left font-bold p-2 rounded-md cursor-pointer hover:bg-black hover:text-white transition"
                >
                    Room
                </li>

                <li
                    onClick={() => router.push("/dashboard/student")}
                    className="w-full text-left font-bold p-2 rounded-md cursor-pointer hover:bg-black hover:text-white transition"
                >
                    Student
                </li>

                <li
                    onClick={() => router.push("/dashboard/fees")}
                    className="w-full text-left font-bold p-2 rounded-md cursor-pointer hover:bg-black hover:text-white transition"
                >
                    Fees
                </li>

                <li
                    onClick={() => router.push("/dashboard/mark")}
                    className="w-full text-left font-bold p-2 rounded-md cursor-pointer hover:bg-black hover:text-white transition"
                >
                    Mark
                </li>


                <li
                    onClick={() => router.push("/dashboard/employee")}
                    className="w-full text-left font-bold p-2 rounded-md cursor-pointer hover:bg-black hover:text-white transition"
                >
                    Employee
                </li>

                <li
                    onClick={() => router.push("/dashboard/salary")}
                    className="w-full text-left font-bold p-2 rounded-md cursor-pointer hover:bg-black hover:text-white transition"
                >
                    Salary
                </li>

                { userEmail == "SuperAdmin@techecy.com" &&
                <li
                    onClick={() => router.push("/user")}
                    className="w-full text-left font-bold p-2 rounded-md cursor-pointer hover:bg-black hover:text-white transition"
                >
                    User
                </li>
                }
            </ul>
        </div >

    );

}
{/* <div className="flex-col items-right w-full justify-center items-center"> */ }
{/* <Main/> */ }
{/* <div className="flex-1 bg-gray-100 p-6"> */ }