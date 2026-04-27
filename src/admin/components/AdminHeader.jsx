import React from 'react'
import {
  Avatar,
  Button,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import {Link} from 'react-router-dom'

function AdminHeader() {
  return (
     <div>
        <Navbar fluid style={{backgroundColor:'#472d30', }}>
         <NavbarBrand href="/">
           <img src="https://static.vecteezy.com/system/resources/previews/019/012/105/original/book-flat-color-icon-png.png" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
           <span style={{color:'#ffe1a8'}} className="self-center whitespace-nowrap text-xl font-semibold dark:text-white"></span>
         </NavbarBrand>
         <div className="flex md:order-2">
          <Button className='bg-amber-50'> Logout</Button>
           <NavbarToggle />
         </div>
       <span style={{color:'#ffe1a8'}}>Dusty Pages</span>
       </Navbar>
       <Navbar style={{backgroundColor:'#e26d5c', height:'40px'  }}>
             <NavbarCollapse className='m-auto'>
               <marquee behavior="" direction=""  width="100%">

Welcome,  Admin! You're all set to manage and monitor the system. Let’s get to work!
               </marquee>
                 </NavbarCollapse>
       </Navbar>
       </div>
  )
}

export default AdminHeader
