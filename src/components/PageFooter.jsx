import React from 'react'
import { Footer } from "flowbite-react";
function PageFooter() {
  return (
    <div>
      <Footer container className="bg-[#4b2e2e] text-white rounded-none">
      <div className="w-full px-6 py-8">
        
        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* LOGO + NAME */}
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"  // your logo
              alt="logo"
              className="w-10"
            />
            <span className="text-xl font-semibold tracking-wide text-[#f5d0a9]">
              Dusty Pages
            </span>
          </div>

          {/* NAV LINKS */}
          <div className="flex gap-6 text-sm text-[#f5d0a9]">
            <a href="#" className="hover:text-white">Home</a>
            <a href="#" className="hover:text-white">Books</a>
            <a href="#" className="hover:text-white">Careers</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-6 border-t border-[#d46a5a]/40"></div>

        {/* BOTTOM */}
        <div className="text-center text-sm text-[#f5d0a9]">
          © 2026 Dusty Pages. All rights reserved.
        </div>

      </div>
    </Footer>
    </div>
  )
}

export default PageFooter
