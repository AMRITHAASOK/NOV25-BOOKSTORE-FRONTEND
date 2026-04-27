import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import { updateUserProfileAPI } from "../../services/allAPIs";
import { serverURL } from "../../services/serverURL";

function AdminSettings() {

  const [adminDetails, setAdminDetails] = useState({
    id: "",
    username: "",
    password: "",
    cpassword: "",
    profile: ""
  });

  const [preview, setPreview] = useState("");

  // 🔹 LOAD DATA (safe)
  useEffect(() => {
    try {
      const data = sessionStorage.getItem("existingUser");

      if (!data || data === "undefined") return;

      const user = JSON.parse(data);

      setAdminDetails({
        id: user._id || "",
        username: user.username || "",
        password: "",
        cpassword: "",
        profile: user.profile || ""
      });

    } catch (err) {
      console.log(err);
    }
  }, []);

  // 🔹 INPUT
  const handleChange = (e) => {
    setAdminDetails({
      ...adminDetails,
      [e.target.name]: e.target.value
    });
  };

  // 🔹 IMAGE
  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPreview(URL.createObjectURL(file));

      setAdminDetails({
        ...adminDetails,
        profile: file
      });
    }
  };

  // 🔹 UPDATE
  const handleUpdate = async () => {

    const { id, username, password, cpassword, profile } = adminDetails;

    if (!id) {
      alert("User not loaded");
      return;
    }

    if (password && password !== cpassword) {
      alert("Password mismatch");
      return;
    }

    const token = sessionStorage.getItem("token");

    const reqHeader = {
      Authorization: `Bearer ${token}`
    };

    const reqBody = new FormData();

    if (username) reqBody.append("username", username);
    if (password) reqBody.append("password", password);

    if (profile instanceof File) {
      reqBody.append("profile", profile);
    }

    try {
      const result = await updateUserProfileAPI(id, reqBody, reqHeader);

      if (result.status === 200) {

        // 🔹 correct key from backend
        sessionStorage.setItem(
          "existingUser",
          JSON.stringify(result.data.updateProfile)
        );

        alert("Updated successfully");
      }

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <AdminHeader />

      <div className="flex">
        <div className="w-64 bg-amber-950 shadow-xl">
          <AdminSidebar />
        </div>

        <div className="flex-1 p-8">
          <h1 className="text-3xl font-semibold text-center text-gray-800 mb-8">
            Settings
          </h1>

          <div className="flex gap-10 items-start">

            {/* LEFT */}
            <div className="w-1/2 px-5 text-gray-600 leading-7">
              <p className="mb-6 text-justify">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>

            {/* RIGHT */}
            <div className="w-1/2">
              <div className="bg-blue-200 rounded-xl shadow-lg p-8">

                {/* IMAGE */}
                <div className="flex justify-center mb-6 relative">
                  <label htmlFor="profileUpload" className="cursor-pointer relative">
                    
                    <img
                      src={
                        preview
                          ? preview
                          : adminDetails.profile?.startsWith("http")
                          ? adminDetails.profile
                          : adminDetails.profile
                          ? `${serverURL}/uploads/${adminDetails.profile}`
                          : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                      }
                      className="w-32 h-32 rounded-lg object-cover border"
                      alt=""
                    />

                    <div className="absolute bottom-0 right-0 bg-yellow-400 p-2 rounded-md">
                      ✏️
                    </div>

                  </label>

                  <input
                    type="file"
                    id="profileUpload"
                    hidden
                    onChange={handleUpload}
                  />
                </div>

                {/* INPUTS */}
                <div className="space-y-4">
                  <input
                    type="text"
                    name="username"
                    value={adminDetails.username}
                    onChange={handleChange}
                    placeholder="Username"
                    className="w-full p-3 rounded-md border outline-none"
                  />

                  <input
                    type="password"
                    name="password"
                    onChange={handleChange}
                    placeholder="Password"
                    className="w-full p-3 rounded-md border outline-none"
                  />

                  <input
                    type="password"
                    name="cpassword"
                    onChange={handleChange}
                    placeholder="Confirm Password"
                    className="w-full p-3 rounded-md border outline-none"
                  />
                </div>

                {/* BUTTONS */}
                <div className="flex justify-between mt-6">
                  <button
                    onClick={() => window.location.reload()}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md"
                  >
                    Reset
                  </button>

                  <button
                    onClick={handleUpdate}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md"
                  >
                    Update
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminSettings;