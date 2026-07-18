import { createBrowserRouter } from "react-router-dom";
import Layout from "../pages/Layout";
import Login from "../auth/Login";
import Register from "../auth/Register";
import Home from "../pages/Home";
import ForgetPassword from "../auth/ForgetPassword";
import UserLayout from "../components/user/UserLayout";
import UserAccount from "../components/user/UserAccount";
import UpdatePicture from "../components/user/UpdatePicture";
import UpdateProfile from "../components/user/UpdateProfile";
import UpdatePassword from "../components/user/UpdatePassword";
import DeleteAccount from "../components/user/DeleteAccount";
import AdminLayout from "../components/admin/AdminLayout";
// import PageNotFound from "../pages/PageNotFound";
import AddAlbum from "../components/admin/AddAlbum";
import AdminDashboard from "../components/admin/AdminDashboard";

import Dashboard from "../components/Home/Dashboard";
import AlbumDetails from "../components/Home/AlbumDetails";
import PublicRoutes from "./PublicRoutes";
import ProtectedRoutes from "./ProtectedRoutes";
import AdminRoutes from "./AdminRoutes";



let routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
        children:[
          {
            index:true,
            element:<Dashboard/>
          },{
            path:"album-details",
            element:<AlbumDetails/>
          }
         
        ]

      },
      {
        path: "auth/login",
        element:(<PublicRoutes><Login/></PublicRoutes>),
      },
      {
        path: "auth/register",
        element: (<PublicRoutes><Register/></PublicRoutes>),
      },
      {
        path: "auth/forget-password",
        element:(<PublicRoutes><ForgetPassword/></PublicRoutes>),
      },
      {
        path:"admin",
        element:(<ProtectedRoutes><AdminRoutes><AdminLayout/></AdminRoutes></ProtectedRoutes>),
         children:[
          {
            index:true,
            element:(<ProtectedRoutes><AdminRoutes><AdminDashboard/></AdminRoutes></ProtectedRoutes>),

          },{
            path:"add-album",
            element:(<ProtectedRoutes><AdminRoutes><AddAlbum/></AdminRoutes></ProtectedRoutes>),
          }
         ]
      },{
        path:"user-profile",
        element:(<ProtectedRoutes><UserLayout/></ProtectedRoutes>),
        children:[
          {
            index:true,
            element:(<ProtectedRoutes><UserAccount/></ProtectedRoutes>),

          },{
            path:"update-picture",
            element:(<ProtectedRoutes><UpdatePicture/></ProtectedRoutes>),
          },{
            path:"update-profile",
            element:(<ProtectedRoutes><UpdateProfile/></ProtectedRoutes>),
          },{
            path:"update-password",
            element:(<ProtectedRoutes><UpdatePassword/></ProtectedRoutes>),
          },{
            path:"delete-account",
            element:(<ProtectedRoutes><DeleteAccount/></ProtectedRoutes>),
          }
        ]

      }
    ],
   
  },
  

  
]);

export default routes;