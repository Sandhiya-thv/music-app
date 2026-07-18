import React, { useContext } from 'react'
import { AlbumContextAPI } from '../../context/AlbumContext'
import Spinner from '../../helper/Spinner'
import { NavLink } from 'react-router-dom'

const Dashboard = () => {
    let {album,isLoading}=useContext(AlbumContextAPI)
    console.log(album);
    
  return (
   <div className=' bg-slate-900 p-8 w-[80%] '>
    <h2 className='text-3xl font-semibold px-2'> Albums </h2>
        <section className='mt-4 flex gap-4 overflow-x auto scrollbar-hide'>
           {album.map((album)=>{
               return(
                <NavLink to="/album-details" state={{album}} key={album.albumId} className='p-4 bg-slate-800 rounded-lg ml-6 border-white shrink-0 '>
                 <img src={album.albumPoster} alt=""  className='w-[230px] h-[250px] rounded-lg '/>
                 <h3 className='text-xl mt-2 text-center font-semibold '>
                    {album.albumTitle}
                 </h3>
                </NavLink>
               )
           })}
        </section>
    {isLoading&&Spinner}
  
   </div>
  )
}

export default Dashboard