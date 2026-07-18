import React, { useContext, useState } from 'react'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa6";
import { NavLink, useNavigate } from 'react-router-dom';
import Spinner from '../helper/Spinner';
import toast from 'react-hot-toast';
import { sendEmailVerification, signInWithEmailAndPassword} from 'firebase/auth';
import { __AUTH } from '../Backend/FirebaseConfig';
import { AuthContextAPI } from '../context/AuthContext';



const Login = () => {
  let [togglePassword, setTogglePassword] = useState(false);
   let[isLoading,setIsLoading]=useState(false)
  let[data,setData]=useState({
    email:"",
    password:""
  })
  let{email,password}=data;
  let navigate=useNavigate();
  let{setAuthUser}=useContext(AuthContextAPI)
  let handleChange = (e) => {
    let value = e.target.value;
    let key = e.target.name;

    setData({ ...data, [key]: value });
  };
  const handleSubmit= async(e)=>{
    e.preventDefault();
    // setIsLoading(true);
    try{
      setIsLoading(true);
    let obj=await signInWithEmailAndPassword(__AUTH,email,password);
    let {user}=obj;
    console.log(user);
    if(user.emailVerified==true){
      toast.success("Login successful")
      setAuthUser(user)
      navigate("/");
    }
    else{
      toast.error("Verify your email")
      sendEmailVerification(user)
    }
    }
    catch(error){
      toast.error(error.message)

    }finally{
      setIsLoading(false);
    }

  }
  return (
    <section className="h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center">
      <div className=" w-[30%] bg-slate-800 p-4 rounded-3xl ">
        <header>
          <h1 className="text-center text-2xl">Login</h1>
        </header>
        <main className="p-2">
          <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
           
            <div>
              <label htmlFor="" className="block text-lg">
                Email
              </label>
              <input
                type="email"
                className="outline-none border-1 w-[100%]  my-1 rounded-md pl-2"
                id="email"
                placeholder="Enter Email"
                onChange={handleChange}
                name="email"
                value={email}
              />
            </div>
            <div className="relative">
              <label htmlFor="password" className="block text-lg">
                Password
              </label>
              <input
                type={togglePassword ? "text" : "password"}
                className="outline-none border-1 w-[100%]  my-1 rounded-md pl-2 curser-pointer"
                id="password"
                placeholder=" Enter Password"
                onChange={handleChange}
                name="password"
                value={password}
              />

              {togglePassword ? (
                <FaEye
                  className="absolute top-9 right-3 cursor-pointer"
                  onClick={() => setTogglePassword(!togglePassword)}
                />
              ) : (
                <FaEyeSlash
                  className="absolute top-9 right-3 cursor-pointer"
                  onClick={() => setTogglePassword(!togglePassword)}
                />
              )}
            </div>
           
            <div>
              <button className="bg-blue-600 rounded-3xl py-1 my-1 w-[100%] cursor-pointer hover:bg-blue-800">
                Login
              </button>
            </div>
            <div className="mt-2 text-center">
              <p>
                Don't have an account ?&nbsp;
                <NavLink to="/auth/register" className="text-red-500">
                  Register
                </NavLink>
                <div className='mt-2 text-center'>
                  <NavLink to="/auth/forget-password" className="text-red-500" >Forget password

                  </NavLink>
                </div>
              </p>
            </div>
          </form>
        </main>
      </div>
      {isLoading&&<Spinner/>}
    </section>
 
  )
}

export default Login