import React, { createContext, useState } from 'react'

//1 Create context
export const searchContext = createContext("")

function SearchContextShare({children}) {
//2 Global state creation 
const [searchKey,setSearchKey]=useState("")

  return (
    <searchContext.Provider value={{searchKey,setSearchKey}}>
        {children}
      
    </searchContext.Provider>
  )
}

export default SearchContextShare
