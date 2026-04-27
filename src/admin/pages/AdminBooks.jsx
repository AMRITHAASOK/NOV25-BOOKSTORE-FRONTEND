import React, { useEffect } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import { Tabs, TabItem } from "flowbite-react";
import { MdDashboard } from "react-icons/md";
import { HiUserCircle } from "react-icons/hi";
import { approveABookAPI, deleteABookAPI, getAllBooksAPI, getAllUsersAPI, rejectABookAPI } from "../../services/allAPIs";
import { MdDelete } from "react-icons/md";
import { serverURL } from "../../services/serverURL";
import { TiTick } from "react-icons/ti";
import { IoCloseSharp } from "react-icons/io5";

function AdminBooks() {

  const [books, setBooks] = React.useState([])
  const [users, setUsers] = React.useState([])
  const getAllBooks = async () => {
    const token = sessionStorage.getItem("token");

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    try {
      const response = await getAllBooksAPI(reqHeader)
      console.log(response);
      setBooks(response.data.book)
    } catch (err) {
      console.log(err);

    }
  }

  const getAllUsers = async () => {
    const token = sessionStorage.getItem("token");

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    try {
      const response = await getAllUsersAPI(reqHeader)
      console.log(response);
      setUsers(response.data.user)
    } catch (err) {
      console.log(err);

    }
  }

  const handleDelete = async (id) => {
    const token = sessionStorage.getItem("token");

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    try {
      const response = await deleteABookAPI(id, reqHeader)
      console.log(response);
      getAllBooks()
    } catch (err) {
      console.log(err);

    }
  }
  const handleApprove = async (id) => {
    const token = sessionStorage.getItem("token");

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    try {
      const response = await approveABookAPI(id, reqHeader)
      console.log(response);
      getAllBooks()
    } catch (err) {
      console.log(err);

    }
  }

  const handleReject = async (id) => {
    const token = sessionStorage.getItem("token");

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    try {
      const response = await rejectABookAPI(id, reqHeader)
      console.log(response);
      getAllBooks()
    } catch (err) {
      console.log(err);

    }
  }

  useEffect(() => {
    getAllBooks()
    getAllUsers()
  }, [])

  return (
    <div className="bg-amber-50 min-h-screen">
      <AdminHeader />

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-amber-950 min-h-screen shadow-xl">
          <AdminSidebar />
        </div>

        {/* Main */}
        <div className="flex-1 p-6 ">
          <h1 className="text-3xl font-bold text-center text-amber-950 mb-6">
            Admin Books
          </h1>

          {/* 🔥 FLOWBITE TABS */}
          <Tabs className="flex justify-center" aria-label="Admin Tabs" variant="underline">

            {/* 📚 BOOK TAB */}
            <TabItem active title="Books" icon={MdDashboard}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">
                {
                  books.length > 0 ?
                    books.map(item => (

                      <div className="bg-white shadow-lg rounded-xl p-4 hover:scale-105 transition">
                        <MdDelete onClick={() => handleDelete(item._id)} className="!text-red-500 text-2xl float-end" />
                        <img
                          src={item.imageUrl}
                          alt=""
                          className="w-full h-40 object-cover rounded-lg"
                        />
                        <h5 className="text-lg font-bold text-center mt-2">
                          {item.title}
                        </h5>
                        <p className="text-red-600 text-center font-semibold"><del>${item.price}</del> ${item.dprice}</p>
                        {item.status === "pending" ?
                          <div className="flex justify-evenly ">
                            <button onClick={() => handleApprove(item._id)} className="mt-3 bg-amber-50 py-2 rounded-lg w-10">
                              <TiTick className="text-2xl ms-2 !text-amber-50" />
                            </button>
                            <button onClick={() => handleReject(item._id)} className="mt-3 bg-amber-50 !text-white py-2 rounded-lg w-10">
                              <IoCloseSharp className="text-2xl ms-2 !text-amber-50" />
                            </button>
                          </div>
                          :
                          item.status === "Approved" ?
                            <button onClick={() => handleReject(item._id)} className="mt-3 bg-amber-50 py-2 rounded-lg w-10">
                              Approved
                            </button>
                            : <button onClick={() => handleApprove(item._id)} className="mt-3 bg-amber-50 py-2 rounded-lg w-10">
                              Rejected
                            </button>
                        }
                      </div>

                    ))
                    : "No books found"
                }

                {/* Card 2 */}
                {/* <div className="bg-white shadow-lg rounded-xl p-4 hover:scale-105 transition">
                <img
                  src="https://via.placeholder.com/200"
                  alt=""
                  className="w-full h-40 object-cover rounded-lg"
                />
                <h5 className="text-lg font-bold text-center mt-2">
                  Book Title
                </h5>
                <p className="text-red-600 text-center font-semibold">$180</p>
                <p className="text-green-600 text-center mt-2 font-semibold">
                  ✔ Approved
                </p>
              </div> */}

                {/* Card 3 */}
                {/* <div className="bg-white shadow-lg rounded-xl p-4 opacity-50">
                <img
                  src="https://via.placeholder.com/200"
                  alt=""
                  className="w-full h-40 object-cover rounded-lg"
                />
                <h5 className="text-lg font-bold text-center mt-2">
                  Book Title
                </h5>
                <p className="text-red-600 text-center font-semibold">$90</p>
                <p className="text-gray-500 text-center mt-2">Sold Out</p>
              </div> */}

              </div>
            </TabItem>

            {/* 👤 USER TAB */}
            <TabItem title="Users" icon={HiUserCircle}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">

                {
                  users.length > 0 ?
                    users.map(item => (

                      <div className="bg-white shadow-lg rounded-xl p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <img
                            src={
                              item.profile
                                ? item.profile.startsWith("http")
                                  ? item.profile
                                  : `${serverURL}/uploads/${item.profile}`
                                : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                            }
                            alt="profile"
                            className="w-12 h-12 rounded-full"
                          />
                          {/* <img
                   src={item.profile}
                    alt="Not Found"
                    className="w-12 h-12 rounded-full"
                  />
                  <img
                    src={`${serverURL}/uploads/${item.profile}`}
                    alt="Not Found"
                    className="w-12 h-12 rounded-full"
                  /> */}
                          <h5 className="font-bold">{item.name}</h5>
                        </div>
                        <p className="text-sm">ID: {item._id}</p>
                        <p>Email: {item.email}</p>
                      </div>
                    ))
                    : "No user found"
                }



              </div>
            </TabItem>

          </Tabs>

        </div>
      </div>
    </div>
  );
}

export default AdminBooks;