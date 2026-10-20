import { IoLogoWechat } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { inputStyles } from "./LoginPage";
import { useState } from "react";
import { authClient } from "../lib/auth-client";
import toast from "react-hot-toast";
/* import { authClient } from "../lib/auth-client";
import toast from "react-hot-toast"; */



export default function RegisterPage() {
  const [authData,setAuthData] = useState({
    fullname:"",
    email:"",
    password:""
  });
  const [loading,setLoading] = useState(false);
  const navigate = useNavigate();


 const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    const {value,name} = e.target;   
    
    setAuthData((prev) => ({
      ...prev,
      [name]:value
    }))
  }

 const handleRegister = async (e:React.SubmitEvent) => {
    e.preventDefault();
    //console.log(authData)
    setLoading(true)
    try {
      const {data,error} = await authClient.signUp.email({
        email:authData.email,
        name:authData.fullname,
        password:authData.password
      });
      
      if(error){
        toast(error.message as string,{
          style:{
                background: "#4f39f6",
            color: "white",
          }
        });
        return;
      }

      if(data) {
         toast("Registration successful",{
          style:{
                background: "#4f39f6",
            color: "white",
          }
        })
      }
      navigate("/chat")
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false);
    } 
  }
  return (
    <div className="min-h-screen backdrop-blur-2xl flex items-center justify-center px-4">
      <div className="w-full max-w-4xl items-center flex justify-between gap-10 max-md:flex-col">
        {/* left side */}
        <div className="flex flex-col items-center text-center gap-3">
          <IoLogoWechat size={80} className="text-violet-500" />
          <h2 className="text-2xl lg:text-3xl font-semibold text-white">
            ChatApp
          </h2>
          <p className="text-gray-400 text-sm max-w-xs">
               Create a new account and join the conversation.
          </p>
        </div>

        {/* rightside */}
        <form onSubmit={handleRegister} className="w-full max-w-sm bg-white/5 border border-white/20 rounded-xl p-6 flex flex-col gap-5 shadow-xl">
          <h2 className="text-2xl font-medium text-white">Register</h2>

          <input
            type="text"
            name="fullname"
            placeholder="Full Name"
            required
            className={inputStyles}
            value={authData.fullname}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            className={inputStyles}
            value={authData.email}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            className={inputStyles}
            value={authData.password}
            onChange={handleChange}
          />

          <button disabled={loading} className="mt-2 bg-linear-to-r from-purple-500 to-indigo-500
                         hover:from-purple-600 hover:to-indigo-600
                         transition rounded-md py-3 font-medium text-white cursor-pointer">
           {loading ? "Registering..." : "Register"}
          </button>

          <p className="text-sm text-center text-gray-400">
            Already have an account?{" "}
            <span onClick={() => navigate("/")} className="text-purple-400 cursor-pointer hover:underline">
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}