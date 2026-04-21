"use client";

import { LogOut, Settings, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaChevronDown, FaChevronUp, FaSearch } from "react-icons/fa";


export default function Headers({ toggle }: { toggle: () => void }) {
    const router = useRouter();
    const [showUserDropdown, setShowUserDropdown] = useState(false);
    const dropdownRef = useRef<HTMLDivElement | null>(null);
    const [fileName, setFileName] = useState("");
    const [userName, setUserName] = useState("");

    useEffect(() => {
        const name = sessionStorage.getItem("userName");
        const url = sessionStorage.getItem("fileName");

        setUserName(name || "");
        setFileName(`/users/${url}` || "");
    }, []);

    //   const imageUrl = `/users/${filename}`;



    // const userName: any = window.sessionStorage.getItem("userName");

    // const userUrl: any = window.sessionStorage.getItem("userUrl");

    // useEffect(() => {
    //     const u = window.sessionStorage.getItem("userName");
    //     if (u) {
    //         setUser(JSON.parse(u));
    //     }
    // }, []);


    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target as Node)
            ) {
                setShowUserDropdown(false);
            }
        };
        if (showUserDropdown) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showUserDropdown]);

    const handleSignOut = () => {
        sessionStorage.clear()
        router.push("/login");
        setShowUserDropdown(false);
    };

    return (
        <div className="fixed top-0 left-0 right-0 h-[70px] z-50 flex bg-white items-center justify-between pt-5 pb-5 px-5 border-b-4 border-gray-200">

            {/* // <div className="p-3.5 bg-blue-400 text-black"> */}
            <div className="flex w-1/3">
                <Link href="/" >
                    <img src="/M.png" alt="" className="w-[150px] h-[50px]" />
                </Link>
                <button className="my-auto ml-2 p-1.5 border-2 rounded-md" onClick={toggle}><img src="/icons8-list-30.png" className="w-auto h-auto" /></button>
            </div>

            <div className="flex justify-center font-bold gap-2 bg-white w-1/3 mx-auto">
                <div className=" bg-white border-2 border-black w-[400px] rounded-md">
                    <input
                        className="bg-white outline-none px-2 py-2 rounded-md"
                        type="text"
                        placeholder="...search"
                    />
                </div>
            </div>

            <div className="flex font-bold items-center justify-end gap-2 rounded-md pr-1 w-1/3 px-3 mx-auto">
                <div className="">
                    {/* {fileName && */}
                    <Image src={fileName || "/public/doublen.jpg"} alt="" className="transition-all  duration-300 rounded-md" width={50} height={50} />
                    {/* } */}
                </div>
                <div>
                    {userName &&
                        <h1 className="bg-white overflow-auto w-auto text-black-600">{userName.toUpperCase()}</h1>
                    }
                </div>


            </div>
            <div ref={dropdownRef} className="relative"><button
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className="flex items-center gap-2 justify-center cursor-pointer "
            >
                {showUserDropdown ? (
                    <FaChevronUp className="w-5 h-4" />
                ) : (
                    <FaChevronDown className="w-5 h-4" />
                )}
            </button>
                {showUserDropdown && (
                    <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                        <Link
                            href=""
                            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100"
                            onClick={() => setShowUserDropdown(false)}
                        >
                            <User className="w-5 h-4" />
                            My Profile
                        </Link>
                        <Link
                            href=""
                            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100"
                            onClick={() => setShowUserDropdown(false)}
                        >
                            <Settings className="w-5 h-4" />
                            Settings
                        </Link>
                        <hr className="my-1 border-gray-200" />
                        <button
                            onClick={handleSignOut}
                            className="flex w-full items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer"
                        >
                            <LogOut className="w-5 h-4" />
                            Logout
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

// {user && (
//                 <div
//                 // className="relative"
//                 onMouseEnter={() => setShowName(true)}
//                 onMouseLeave={() => setShowName(false)}
//             >
//                 <Image
//                     src={`${user.image || null}`}
//                     alt="Profile"
//                     width={40}
//                     height={40}
//                     className="rounded-full cursor-pointer border"
//                 />
//                 {showName && (
//                     <div className="absolute -bottom-10 right-0 bg-black text-white px-3 py-1 rounded text-sm shadow-lg">
//                         {user.username}
//                     </div>
//                 )}
//             </div>
//             )}