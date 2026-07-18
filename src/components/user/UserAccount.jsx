import React, { useContext, useState } from "react";
import { AuthContextAPI } from "../../context/AuthContext";
import { NavLink } from "react-router-dom";
import { UserContextAPI } from "../../context/UserContext";

const UserAccount = () => {
  let { authUser } = useContext(AuthContextAPI);
  let {userProfile}=useContext(UserContextAPI);
  return (
    <section className="h-[100%] w-[100%]  flex items-center justify-center">
      <article className="min-h-[340px] w-[40%] bg-slate-900 rounded-xl p-4 ">
        <header className="h-[100%] w-[100%] bg-slate-700 rounded-t-xl  flex flex-col items-center">
          <img
            src={authUser?.photoURL}
            className="h-28 w-28 rounded-full -mt-16"
            alt=""
          />
          <h2>{authUser?.displayName}</h2>
          <p>{authUser?.email}</p>
        </header>
        {userProfile ? (
          <div className="mt-2 ">
            <h2 className="text-xl text-slate-400">Personal Info</h2>
            <article className="flex flex-wrap gap-4 mt-2">
              <div className="w-[48%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-xl text-slate-400">Phone Number</h3>
                <p>{userProfile?.phonenumber}</p>
              </div>
              <div className="w-[48%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-xl text-slate-400">DateOfBirth</h3>
                <p>{userProfile?.dob}</p>
              </div>
              <div className="w-[48%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-xl text-slate-400">Language</h3>
                <p>{userProfile?.language}</p>
              </div>
              <div className="w-[48%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-xl text-slate-400">Gender</h3>
                <p>{userProfile?.gender}</p>
              </div><div className="w-[100%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-xl text-slate-400">Address</h3>
                <p>{userProfile?.address}</p>
              </div>
            </article>
          </div>
        ) : (
          <>
            <div className="h-[150px] w-[100%] flex items-center justify-center gap-4 flex-col">
              <h1 className="text-lg">User data not present</h1>
              <NavLink
                to="/user-profile/update-profile"
                className="bg-blue-800 p-2 rounded-lg">
                Add user data
              </NavLink>
            </div>
          </>
        )}
      </article>
    </section>
  );
};

export default UserAccount;