import Link from "next/link";
 
export default function Footer({ open }: { open: boolean }) {
  return (
     <div className={`fixed bottom-0 h-[30px] bg-[#d1d8e6]
      flex items-center justify-between px-6 font-bold transition-all duration-300 z-40
      ${open ? "left-[260px]" : "left-0"} right-0`}>
      <div><span className="text-gray-500">2024-2025 ©</span> School Project</div>
 
      <div>
       <span className="text-gray-500"> Design & Develop By</span>
        <Link
          className="pl-1.5 hover:text-blue-600 hover:underline"
          href="https://doublene.com"
        >
          Doublene
        </Link>
      </div>
    </div>
  );
}