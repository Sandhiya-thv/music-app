import { createContext, useContext, useEffect, useState } from "react"
import { __DB } from "../Backend/FirebaseConfig";
import { AuthContextAPI } from "./AuthContext";
import { doc, onSnapshot } from "firebase/firestore";

export let UserContextAPI=createContext();

let UserProvider=(props)=>{
    let {authUser} =useContext(AuthContextAPI);
    let[userProfile,setUserProfile]=useState(null)

    useEffect(()=>{
        let fetchProfile=()=>{
          let user_collection=  doc(__DB,"user_profile",authUser?.uid);
            onSnapshot(user_collection,(data)=>{
                // console.log(data.data());
                setUserProfile(data.data())
            })
        }
        if(authUser){
            fetchProfile();
        }

    },[authUser]);
    return( <UserContextAPI.Provider value={{userProfile}}>
        {props.children}
    </UserContextAPI.Provider>)

}
export default UserProvider