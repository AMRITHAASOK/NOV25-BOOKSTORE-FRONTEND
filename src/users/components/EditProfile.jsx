import React, { useEffect, useState } from "react";
import { Button, Drawer, DrawerHeader, DrawerItems } from "flowbite-react";
import { Label, TextInput } from "flowbite-react";
import { serverURL } from "../../services/serverURL";
import { updateUserProfileAPI } from "../../services/allAPIs";

function EditProfile() {
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = () => setIsOpen(false);

  // user details
  const [userDetails, setUserDetails] = useState({
    id: "",
    username: "",
    password: "",
    cpassword: "",
    bio: "",
    profile: "",
  });

  const [preview, setPreview] = useState("");

  // load from sessionStorage
  useEffect(() => {
    const userData = JSON.parse(sessionStorage.getItem("existingUser"));

    if (userData) {
      setUserDetails({
        id: userData._id,
        username: userData.username,
        password: "",
        cpassword: "",
        bio: userData.bio,
        profile: userData.profile || "",
      });
    }
  }, []);

  // image upload
  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPreview(URL.createObjectURL(file));

      // store file
      setUserDetails({ ...userDetails, profile: file });
    }
  };

  // update profile
  const handleUpdate = async () => {
    const { id, username, password, cpassword, bio, profile } = userDetails;

    if (password && password !== cpassword) {
      alert("Password Mismatch");
      return;
    }

    const token = sessionStorage.getItem("token");

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    const reqBody = new FormData();

    if (username) reqBody.append("username", username);
    if (password) reqBody.append("password", password);
    if (bio) reqBody.append("bio", bio);

    // instanceof File : Sends the profile only if it’s a new uploaded file, otherwise skips it.
    if (profile instanceof File) {
      reqBody.append("profile", profile);
    }

    try {
      const response = await updateUserProfileAPI(id, reqBody, reqHeader);
console.log(response);

      alert(response.data.message);

      // update session
      sessionStorage.setItem(
        "existingUser",
        JSON.stringify(response.data.updateProfile)
      );
      

      setIsOpen(true);
     handleClose()
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      {/* Button */}
      <div className="flex min-h-[50vh] items-center justify-center">
        <Button
          className="bg-amber-50 hover:bg-amber-600"
          onClick={() => setIsOpen(true)}
        >
          Edit profile
        </Button>
      </div>

      {/* Drawer */}
      <Drawer open={isOpen} onClose={handleClose} className="bg-amber-100">
        <DrawerHeader title="Edit Profile" />

        <DrawerItems>
          {/*  IMAGE */}
          <Label>
            <TextInput type="file" hidden onChange={handleUpload} />

            <img
              src={
                preview
                  ? preview
                  : userDetails.profile
                  ? `${serverURL}/uploads/${userDetails.profile}`
                  : "https://i.pinimg.com/originals/5c/bc/f4/5cbcf42384e992638df32657f7de7469.png"
              }
              alt="profile"
              className="w-40 h-40 mx-auto pt-2 rounded-full object-cover cursor-pointer"
            />
          </Label>

          {/* Username */}
          <div className="flex">
            <h1 className="mt-3 mx-auto text-2xl">
              {userDetails.username}
            </h1>
            <img
              src="https://www.pngall.com/wp-content/uploads/8/Verification-Blue-Tick-PNG.png"
              className="w-6 h-6 mt-2"
              alt=""
            />
          </div>

          <TextInput
            value={userDetails.username}
            onChange={(e) =>
              setUserDetails({
                ...userDetails,
                username: e.target.value,
              })
            }
            placeholder="Username"
            className="my-2"
          />

          {/* Password */}
          <TextInput
            type="password"
            onChange={(e) =>
              setUserDetails({
                ...userDetails,
                password: e.target.value,
              })
            }
            placeholder="Password"
            className="my-2"
          />

          <TextInput
            type="password"
            onChange={(e) =>
              setUserDetails({
                ...userDetails,
                cpassword: e.target.value,
              })
            }
            placeholder="Confirm Password"
            className="my-2"
          />

          {/* Bio */}
          <TextInput
            value={userDetails.bio}
            onChange={(e) =>
              setUserDetails({
                ...userDetails,
                bio: e.target.value,
              })
            }
            placeholder="Bio"
            className="my-2"
          />

          {/* Button */}
          <Button
            onClick={handleUpdate}
            className="bg-amber-900 !text-amber-50 mx-auto mt-5"
          >
            Update profile
          </Button>
        </DrawerItems>
      </Drawer>
    </div>
  );
}

export default EditProfile;