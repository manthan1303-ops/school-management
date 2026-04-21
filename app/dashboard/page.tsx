"use client";

import { useRouter } from "next/navigation";
import { FaSearch } from "react-icons/fa";
import Headers from "../../componet/header";
import Sidebars from "../../componet/sidebar";
import Footer from "../../componet/footer";
import Main from "../../componet/main";
import { useState } from "react";

export default function MainPage() {
  const router = useRouter();
  const [open, setOpen] = useState(true);

  return (

    <div className="min-h-screen flex flex-col">

      <Headers toggle={() => setOpen(!open)} />

      <div className="flex flex-1 pt-[70px]">

        <Sidebars open={open} />
        <div className={`flex-1 flex flex-col transition-all duration-300 bg-gray-200
                 ${open ? "ml-[260px]" : "ml-[0px]"}`}>


          <div className="flex flex-col flex-1">
            <div className="flex-1 overflow-auto p-4 bg-gray-100">
              {/* Page content */}
            </div>

          </div>
        </div>
        <Footer open={open} />

      </div>
    </div>

    // <div className=" flex-col min-h-screen">
    //   <Headers toggle={() => setOpen(!open)} />
    //   <div className="flex flex-1">
    //   <Sidebars open={open} />
    //   <div className="flex overfolw-auto flex-col flex-1 justify-between bg-white-400">
    //     <div className="overflow"></div>
    //     <Footer />
    //   </div>
    // </div>
    // </div >
  );
}