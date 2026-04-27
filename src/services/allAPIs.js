import commonAPI from "./commonAPI";
import { serverURL } from "./serverURL";

//REGISTER API - POST (reqBODY)
export const registerAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,"")
}

//LOGIN API - POST (reqBODY)
export const loginAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,"")
}

//GoogleLOGIN API - POST (reqBODY)
export const googleLoginAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/googleLogin`,reqBody,"")
}

//addbook - /api/addBook
export const addBookAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addBook`,reqBody,reqHeader)
}

/// VIEW BOOKS api/viewBooks
export const viewAllBooksAPI=async(searchKey,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewBooks?search=${searchKey}`,"",reqHeader)
}
/// Home BOOKS api/viewBooks
export const viewHomeBooksAPI=async()=>{
    return await commonAPI('GET',`${serverURL}/api/homeBooks`,"","")
}

/// Home BOOKS api/viewBooks
export const getABookAPI=async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getABook/${id}`,"",reqHeader)
}

//USER PROFILE UPDATION   - endpoints define
export const updateUserProfileAPI=async(id,reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/updateProfile/${id}`,reqBody,reqHeader)
}


/// GET ALL  BOOKS ADMIN - SIDE api/viewBooks
export const getAllBooksAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getAllBooks`,"",reqHeader)
}

/// GET ALL USERS
export const getAllUsersAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getAllUsers`,"",reqHeader)
}

/// delete A BOOK 
export const deleteABookAPI=async(id,reqHeader)=>{
    return await commonAPI('DELETE',`${serverURL}/api/deleteABook/${id}`,"",reqHeader)
}

/// Approve A BOOK 
export const approveABookAPI=async(id,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/approveABook/${id}`,"",reqHeader)
}

/// Reject A BOOK 
export const rejectABookAPI=async(id,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/rejectABook/${id}`,"",reqHeader)
}

//make payment

export const makePaymentAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/makepayment`,reqBody,reqHeader)
}
