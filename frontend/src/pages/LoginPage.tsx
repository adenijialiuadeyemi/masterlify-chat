import { useState } from "react";
import { IoLogoWechat } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { authClient } from "../lib/auth-client";
import toast from "react-hot-toast";
/* import { authClient } from "../lib/auth-client";
import toast from "react-hot-toast"; */

export const inputStyles =
  "py-3 px-2 border border-gray-500 rounded-md outline-none text-white placeholder-gray-300 bg-transparent w-full";

export default function LoginPage() {
   const [authData,setAuthData] = useState({     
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
  
   const handleLogin = async (e:React.SubmitEvent) => {
      e.preventDefault();
      setLoading(true)
      try {
        const {data,error} = await authClient.signIn.email({
          email:authData.email,         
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
           toast("Login successful",{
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
            Sign in to your account and start chatting in real time.
          </p>
        </div>

        {/* rightside */}
        <form onSubmit={handleLogin} className="w-full max-w-sm bg-white/5 border border-white/20 rounded-xl p-6 flex flex-col gap-5 shadow-xl">
          <h2 className="text-2xl font-medium text-white">Login</h2>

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
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-sm text-center text-gray-400">
            Don&apos;t have an account?{" "}
            <span onClick={() => navigate("/register")} className="text-purple-400 cursor-pointer hover:underline">
              Register
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}