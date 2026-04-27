import React, { use, useEffect } from 'react'
import {
  Avatar,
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
function Header() {
  const [token,setToken]= React.useState("")
  const [userDetails,setuserDetails]=React.useState({})
  console.log(userDetails);
  
  useEffect(()=>{
    setToken(sessionStorage.getItem("token"))
    setuserDetails(JSON.parse(sessionStorage.getItem("existingUser")))
  },[token])
  return (
    <div>
     <Navbar fluid style={{backgroundColor:'#472d30', }}>
      <NavbarBrand href="/">
        <img src="https://static.vecteezy.com/system/resources/previews/019/012/105/original/book-flat-color-icon-png.png" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span style={{color:'#ffe1a8'}} className="self-center whitespace-nowrap text-xl font-semibold dark:text-white"></span>
      </NavbarBrand>
      <div className="flex md:order-2">
       {
        token ?  
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <img alt="User settings" width={'50px'} src={userDetails.profile} referrerPolicy="origin" className="rounded-full" />
          }
        >
          <DropdownHeader>
            <span className="block text-sm">{userDetails.username}</span>
            <span className="block truncate text-sm font-medium">{userDetails.email}</span>
          </DropdownHeader>
         <Link to={'/profile'}>
          <DropdownItem >Profile</DropdownItem>
          </Link>
          <DropdownItem>Settings</DropdownItem>
          <DropdownItem>Earnings</DropdownItem>
          <DropdownDivider />
          <DropdownItem>Sign out</DropdownItem>
        </Dropdown>:
         <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar alt="User settings" img="https://static.vecteezy.com/system/resources/previews/016/774/583/original/3d-user-icon-on-transparent-background-free-png.png" rounded />
          }
        >
         
         <Link to={'/login'}>
          <DropdownItem >Login</DropdownItem>
          </Link>
           <Link to={'/register'}>
          <DropdownItem >Register</DropdownItem>
          </Link>
         
        </Dropdown>
       }
        <NavbarToggle />
      </div>
    <span style={{color:'#ffe1a8'}}>Dusty Pages</span>
    </Navbar>
    <Navbar style={{backgroundColor:'#e26d5c', height:'40px'  }}>
          <NavbarCollapse className='m-auto'>
        <NavbarLink style={{color:'#ffe1a8'}} href="/" active>
          Home
        </NavbarLink>
        <NavbarLink style={{color:'#ffe1a8'}} href="/allbooks">Books</NavbarLink>
        <NavbarLink style={{color:'#ffe1a8'}} href="/careers">Careers</NavbarLink>
        <NavbarLink style={{color:'#ffe1a8'}} href="/contact">Contact</NavbarLink>
      </NavbarCollapse>
    </Navbar>
    </div>
  )
}

export default Header
