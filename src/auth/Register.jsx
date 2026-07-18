import React, { useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa6";
import toast from "react-hot-toast";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import { __AUTH } from "../Backend/FirebaseConfig";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import Spinner from "../helper/Spinner";
const Register = () => {
  let [togglePassword, setTogglePassword] = useState(false);
  let [toggleConfirmpassword, setToggleConfirmPassword] = useState(false);
  let navigate = useNavigate();
  let[isLoading,setIsLoading]=useState(false)

  let [data, setData] = useState({
    username: "",
    email: "",
    password: "",
    confirmpassword: "",
  });

  let { username, email, password, confirmpassword } = data;

  let handleChange = (e) => {
    let value = e.target.value;
    let key = e.target.name;

    setData({ ...data, [key]: value });
  };

  let handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      if (password !== confirmpassword) {
        toast.error("Confirm password does not match");
        setData({ ...data, confirmpassword: "" });
      } else {
        let obj = await createUserWithEmailAndPassword(__AUTH, email, password);
        let { user } = obj;

        await updateProfile(user, {
          displayName: username,
          photoURL:
            "https://i.pinimg.com/736x/31/7d/19/317d1925fd926b4d63dcb4ed33b67c14.jpg",
        });
        sendEmailVerification(user);
        toast("Verification link sent");
        toast.success("User registered");
        navigate("/auth/login");
      }
    } catch (error) {
      toast.error(error.message);
    }
    finally{
      setIsLoading(false);
    }
  };
  return (
    <section className="h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center">
      <div className=" w-[30%] bg-slate-800 p-4 rounded-3xl ">
        <header>
          <h1 className="text-center text-2xl">Register</h1>
        </header>
        <main className="p-2">
          <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="username" className="block text-lg">
                Username
              </label>
              <input
                type="text"
                className="outline-none border-1 w-[100%]  my-1 rounded-md pl-2"
                id="username"
                placeholder="Enter username"
                onChange={handleChange}
                name="username"
                value={username}
              />
            </div>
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
            <div className="relative">
              <label htmlFor="confirmpassword" className="block text-lg">
                Confirm Password
              </label>
              <input
                type={toggleConfirmpassword ? "text" : "password"}
                className="outline-none border-1 w-[100%]  my-1 rounded-md pl-2"
                id="confirmpassword"
                placeholder="Confirm Password"
                onChange={handleChange}
                name="confirmpassword"
                value={confirmpassword}
              />
              {toggleConfirmpassword ? (
                <FaEye
                  className="absolute top-9 right-3 cursor-pointer"
                  onClick={() =>
                    setToggleConfirmPassword(!toggleConfirmpassword)
                  }
                />
              ) : (
                <FaEyeSlash
                  className="absolute top-9 right-3 cursor-pointer"
                  onClick={() =>
                    setToggleConfirmPassword(!toggleConfirmpassword)
                  }
                />
              )}
            </div>

            <div>
              <button className="bg-blue-600 rounded-3xl py-1 my-1 w-[100%] cursor-pointer hover:bg-blue-800">
                Register
              </button>
            </div>
            <div className="mt-2 text-center">
              <p>
                Already have an account ?&nbsp;
                <NavLink to="/auth/login" className="text-red-500">
                  Login
                </NavLink>
              </p>
            </div>
          </form>
        </main>
      </div>
      {isLoading&&<Spinner/>}
    </section>
  );
};

export default Register;