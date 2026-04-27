import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'

function AdminCareers() {
  return (
    <div>
      <AdminHeader/>
          <div className='flex'>
            <div className='w-60 h-screen bg-amber-950 '>
              <AdminSidebar/>
            </div>
            <div>
              Adim Careers
            </div>
          </div>
    </div>
  )
}

export default AdminCareers
