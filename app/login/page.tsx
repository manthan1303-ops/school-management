"use client";
// import { console } from "inspector";
import { Eye, Image, Mail, User } from "lucide-react";
import { set } from "mongoose";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { GrGoogle, GrGooglePay } from "react-icons/gr";

export default function LoginPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [username, setUserName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isLogin, setIsLogin] = useState(true);
  const [success, setSuccess] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  }

  const handleChangeUsername = (value: string) => {
    if (value) {
      setUserName(value)
    }
  }

  const handleChangeEmail = (value: string) => {
    if (value) {
      setEmail(value)
    }
  }

  const handleChangePassword = (value: string) => {
    if (value) {
      setPassword(value)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) return alert("Please select a image first!");

    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch("/api/userimage", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (data.success) {

      const resp = await fetch('/api/user', {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username,
          email: email,
          password: password,
          filename: data.fileName,
          url: data.url,
        }),
      })
      console.log(resp)
      if (resp.ok) {
        setIsLogin(true);
        setSuccess(true)
      }
      setImageUrl(data.url);
    } else {
      alert("Upload failed: " + data.error)
    }
  }

  useEffect(() => {
    const userEmail = window.sessionStorage.getItem("userEmail");
    const userName = window.sessionStorage.getItem("userName");

    if (userEmail && userName) {
      router.push('/dashboard');
    }

  }, [router]);

  const handleLogin = async () => {
    const data = { email, password };

    const res = await fetch('/api/login', {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),

    });

    const result = await res.json();
    console.log(result.data);


    if (res.ok) {

      window.sessionStorage.setItem('userName', result.data.username);
      // console.log('user', result.user)
      window.sessionStorage.setItem('fileName', result.data.filename);
      // const user = window.sessionStorage.getItem('fileName');
      // console.log("Manthan", user)
      // const imageUrl = `/users/${result.user.filename}`;
      // window.sessionStorage.setItem('userUrl', imageUrl);

      window.sessionStorage.setItem('userEmail', result.data.email);
      window.sessionStorage.setItem('schoolId', result.data.schoolId);
      // const user = window.sessionStorage.getItem('userEmail');
      // console.log("userEmail", user);

      router.push("/dashboard");
    } else {
      alert(result.error);
    }
  }


  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-200 to-blue-200 p-6">

      <div className="rounded-3xl shadow-xl h-[650px] flex w-[1000px] overflow-hidden bg-white">

        {/* LEFT SIDE */}
        <div
          className={`w-1/2 p-8 flex flex-col justify-center transition-all duration-500 ${isLogin ? "bg-[#7494ec] text-white rounded-r-[150px]" : "bg-white text-black"
            }`}
        >
          {isLogin ? (
            /* WELCOME LEFT (BLUE) */
            <div className="text-center justify-center">
              <h1 className="text-4xl font-bold mb-2">Hello, Welcome!</h1>
              <p className="mb-4 font-bold text-[20px]">Don't have an account?</p>
              <button
                onClick={() => setIsLogin(false)}
                className="px-6 py-2 rounded-lg font-bold text-[15px] text-white transition border-2"
              >
                Register
              </button>
            </div>
          ) : (
            /* REGISTER FORM (WHITE) */
            <div className="w-full">

              <h1 className="text-4xl text-center font-bold py-3 mb-3">Registration</h1>
              <div className="flex justify-center items-center mb-3 bg-gray-300 rounded-md">
                <input type="text" placeholder="Username" className="w-full mb p-3 bg-gray-300 rounded-md placeholder-[#888]" onChange={(e) => {
                  handleChangeUsername(e.target.value)
                }} />
                <User className="flex justify-center items-center m-3" />
              </div>
              <div className="flex justify-center items-center mb-3 bg-gray-300 rounded-md">
                <input type="email" placeholder="Email" className="w-full mb p-3 bg-gray-300 rounded-md placeholder-[#888]" onChange={(e) => {
                  handleChangeEmail(e.target.value)
                }} />
                <Mail className="flex justify-center items-center m-3" />
              </div>
              <div className="flex justify-center items-center mb-3 bg-gray-300 rounded-md">
                <input type="password" placeholder="Password" className="w-full mb p-3 bg-gray-300 rounded-md placeholder-[#888]"
                  onChange={(e) => {
                    handleChangePassword(e.target.value)
                  }} />
                <Eye className="flex justify-center items-center m-3" />

              </div>
              <div className="flex justify-center items-center mb-3 bg-gray-300 rounded-md">
                {/* Image Input */}
                <input
                  type="file"
                  accept="image/*"
                  // onChange={handleChange}
                  className="w-full mb p-3 bg-gray-300 rounded-md placeholder-[#888]"
                  onChange={handleChange}
                />
                <Image className="flex justify-center items-center m-3" />
              </div>
              <button type="submit" className="bg-[#7494ec] text-white font-bold w-full mt-8 py-3 rounded-lg" onClick={handleRegister}>Register</button>
              {/* <p className="flex justify-center mt-7 text-2xl my-[10px]">or login with social platforms</p>
                <div className="flex justify-center gap-4 mt-4 py-4">
                  <button className="w-12 rounded-md border-2 border-white h-12 gap-2 m-0.5 font-bold text-2xl">
                    <img src="google.png" className="" />
                  </button>
                  <button className="w-12 bg-blue-600 rounded-md h-12 gap-2 m-0.5 font-bold text-4xl">
                    <span className="text-white">f</span>
                  </button>
                  <button className="w-12 bg-gray rounded-md h-12 gap-2 m-0.5">
                    <img src="github.png" className="" />
                  </button>
                  <button className="w-12 rounded-md border-2 bg-blue-600 border-white h-12 gap-2 m-0.5 font-bold text-4xl">
                    <span className="text-white">in</span>
                  </button>
                </div> */}

            </div>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div
          className={`w-1/2 p-12 flex flex-col justify-center transition-all duration-500 ${isLogin ? "bg-white text-black" : "bg-[#7494ec] text-white rounded-l-[150px]"
            }`}
        >
          {isLogin ? (
            /* LOGIN FORM (WHITE) */
            <div className="">
              <h1 className="text-[36px] font-bold pb-10 text-center">Login</h1>
              <div className="flex justify-center items-center mb-3 bg-gray-300 rounded-md">
                <input type="text" placeholder="Email" className="w-full 
                p-3 bg-gray-300 rounded-md placeholder-[#888] items-center" onChange={(e) => setEmail(e.target.value)} />
                <Mail className="flex justify-center items-center m-3" />
              </div>

              <div className="flex justify-center items-center mb-3 bg-gray-300 rounded-md">
                <input type="password" placeholder="Password" className="w-full p-3 bg-gray-300 rounded-md placeholder-[#888]" onChange={(e) => setPassword(e.target.value)} />
                <Eye className="flex justify-center items-center m-3" />
              </div>
              <div className="justify-center flex p-3 mb-3">
                {/* <a href="#">Forgot Password?</a> */}
              </div>
              <button className="bg-[#7494ec] text-white font-bold w-full p-3 mb-3 rounded-lg" onClick={handleLogin}>Login</button>

            </div>
          ) : (
            /* WELCOME BACK (BLUE) */
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-2">Welcome Back!</h1>
              <p className="mb-4 text-[20px]">Already have an account?</p>
              <button
                onClick={() => setIsLogin(true)}
                // className="px-6 py-2 rounded-lg text-white-600 border-white transition border-2"
                className="px-6 py-2 rounded-lg font-bold text-[15px] text-white transition border-2 "
              >
                Login
              </button>
            </div>
          )}
        </div>
      </div >
    </div >
  );
}

// <p className="flex justify-center text-2xl my-[10px]">or login with social platforms</p>
//               <div className="flex justify-center gap-4 py-4">
//                 <button className="w-12 rounded-md border-2 border-white h-12 gap-2 m-0.5 font-bold text-2xl">
//                   <img src="google.png" className="" />
//                 </button>
//                 <button className="w-12 bg-blue-600 rounded-md h-12 gap-2 m-0.5 font-bold text-4xl">
//                   <span className="text-white">f</span>
//                 </button>
//                 <button className="w-12 bg-gray rounded-md h-12 gap-2 m-0.5">
//                   <img src="github.png" className="" />
//                 </button>
//                 <button className="w-12 rounded-md border-2 bg-blue-600 border-white h-12 gap-2 m-0.5 font-bold text-4xl">
//                   <span className="text-white">in</span>
//                 </button>
//               </div>