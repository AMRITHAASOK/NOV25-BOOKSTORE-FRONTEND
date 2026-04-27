import { Label, TextInput } from 'flowbite-react'
import React from 'react'
import { Avatar, List, ListItem } from "flowbite-react";
import { FaHome } from "react-icons/fa";
import { Link } from 'react-router-dom';
function AdminSidebar() {
  return (
    <div>
      <div>
         <Label>
                  <TextInput type='file' hidden/>
                 <img src="https://i.pinimg.com/originals/5c/bc/f4/5cbcf42384e992638df32657f7de7469.png" alt="" className='w-40 mt-10 mx-auto pt-1' />
                  
                  </Label>  
                 <div className='flex'>
                      <h1 className='mt-1 ms-20 text-2xl !text-amber-50'>Admin</h1>
                      <img src="https://www.pngall.com/wp-content/uploads/8/Verification-Blue-Tick-PNG.png" className='w-6 h-6 mt-2  ' alt="" />
                    </div>

      </div>

      <div>
        <List unstyled className="max-w-md divide-y divide-gray-200 mt-5 dark:divide-gray-700 ">
      <ListItem className="pb-3 sm:pb-4 hover:bg-amber-800 text-center">
       <Link to={'/admin-home'}>
        <div className="flex items-center   p-2 ">
            <FaHome className='!text-amber-50 ms-10' />
          <div className=" flex ">
            <h1 className="truncate font-medium ms-3 text-xl !text-amber-50 ">Home</h1>
           
          </div>
        
        </div>
       </Link>
      </ListItem>
    <ListItem className="pb-3 sm:pb-4 hover:bg-amber-800 text-center">
       <Link to={'/admin-books'}>
        <div className="flex items-center   p-2 ">
            <FaHome className='!text-amber-50 ms-10' />
          <div className=" flex ">
            <h1 className="truncate font-medium ms-3 text-xl !text-amber-50 ">All Books</h1>
           
          </div>
        
        </div>
       </Link>
      </ListItem>
       <ListItem className="pb-3 sm:pb-4 hover:bg-amber-800 text-center">
       <Link to={'/admin-careers'}>
        <div className="flex items-center   p-2 ">
            <FaHome className='!text-amber-50 ms-10' />
          <div className=" flex ">
            <p className="truncate font-medium ms-3 text-xl !text-amber-50 ">Careers</p>
           
          </div>
        
        </div>
       </Link>
      </ListItem>
       <ListItem className="pb-3 sm:pb-4 hover:bg-amber-800 text-center">
       <Link to={'/admin-settings'}>
        <div className="flex items-center   p-2 ">
            <FaHome className='!text-amber-50 ms-10' />
          <div className=" flex ">
            <p className="truncate font-medium ms-3 text-xl !text-amber-50 ">Settings</p>
           
          </div>
        
        </div>
       </Link>
      </ListItem>
    </List>
      </div>

    </div>
  )
}

export default AdminSidebar
