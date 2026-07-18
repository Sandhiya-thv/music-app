import React from 'react'
import { NavLink } from 'react-router-dom';

const AdminSidebar = () => {
  return (
    <div className='h-[calc(100vh-70px)] sticky top-[70px] w-[20%] bg-slate-600 px-4 py-8 flex flex-col '>
      <ul className='flex flex-col gap-5'>
      <li>
        <NavLink to="/admin" end className={(obj)=>{
          let{isActive}=obj;
          return `hover:bg-blue-800 w-[100%]  px-2 font-semibold py-2 rounded-lg flex items-center gap-2 text-lg ${
            isActive && "bg-blue-600"
          } `;

        }}>Dashboard </NavLink>
      </li>
      <li>
        <NavLink to="/admin/add-album"  className={(obj)=>{
          let{isActive}=obj;
          return `hover:bg-blue-800 w-[100%]  px-2 font-semibold py-2 rounded-lg flex items-center gap-2 text-lg ${
            isActive && "bg-blue-600"
          } `;}}> Add album

        </NavLink>
      </li>
      
      </ul>
    </div>
  )
}

export default AdminSidebar