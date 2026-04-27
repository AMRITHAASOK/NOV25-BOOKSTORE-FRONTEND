import { Button } from "flowbite-react";
import React from "react";
import { Checkbox, Label, TextInput } from "flowbite-react";
import { Link, useNavigate } from "react-router-dom";
import { googleLoginAPI, loginAPI, registerAPI } from "../services/allAPIs";
import { ToastContainer, toast, Bounce } from "react-toastify";
import { jwtDecode } from "jwt-decode";
import { GoogleLogin } from "@react-oauth/google";
function Auth({ register }) {
  console.log(register);

  const navigate = useNavigate();
  //to hold userdetails from the form
  const [userDetails, setUserDetails] = React.useState({
    username: "",
    email: "",
    password: "",
  });

  const handleRegister = async () => {
    console.log(userDetails);
    if (userDetails.username && userDetails.email && userDetails.password) {
      try {
        const response = await registerAPI(userDetails);
        console.log(response);
        if (response.status === 201) {
          toast.success(response.data.message, {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });

          setTimeout(() => {
            navigate("/login");
          }, 4000);
          setUserDetails({
            username: "",
            email: "",
            password: "",
          });
        } else {
          console.log(response);
        }
      } catch (err) {
        console.log(err);
        console.log(err.response);
        // alert()
        toast.error(err.response.data.message, {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
          transition: Bounce,
        });
      }
    } else {
      alert("Please fill the form");
    }
  };

  const handleLogin = async () => {
    console.log(userDetails);
    if (userDetails.email && userDetails.password) {
      try {
        const response = await loginAPI(userDetails);
        console.log(response);
        if (response.status === 200) {
          sessionStorage.setItem("token",response.data.token)
          sessionStorage.setItem("existingUser",JSON.stringify(response.data.existingUser))
          toast.success(response.data.message, {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });
          if (response.data.existingUser.role == "user") {
            setTimeout(() => {
              navigate("/");
            }, 4000);
            setUserDetails({
              email: "",
              password: "",
            });
          } else {
            setTimeout(() => {
              navigate("/admin-home");
            }, 4000);
            setUserDetails({
              email: "",
              password: "",
            });
          }
        }
      } catch (err) {
        console.log(err);
        console.log(err.response.data);
        toast.error(err.response.data.message, {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
          transition: Bounce,
        });
      }
    } else {
      alert("Please fill the form");
    }
  };

  const handleGoogleLogin = async (credential) => {
    console.log(credential);
    const decoded = jwtDecode(credential.credential);
    console.log(decoded);
    try {
      const response = await googleLoginAPI({
        email: decoded.email,
        password: "googlepswd",
        username: decoded.name,
        profile: decoded.picture,
      });
      console.log(response);
       if (response.status === 200) {
          sessionStorage.setItem("token",response.data.token)
          sessionStorage.setItem("existingUser",JSON.stringify(response.data.existingUser))
        }
        else if(response.status === 201){
           sessionStorage.setItem("token",response.data.token)
          sessionStorage.setItem("existingUser",JSON.stringify(response.data.newUser))
    
        }

        navigate('/')
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <form className="flex max-w-md flex-col gap-4 mx-auto border p-10 mt-15 rounded-2xl shadow bg-amber-900">
        {register ? (
          <h1 className="text-3xl m-5 text-center !text-amber-50">
            Register here...
          </h1>
        ) : (
          <h1 className="text-3xl m-5 text-center  !text-amber-50">
            Login here...
          </h1>
        )}

        {register && (
          <div>
            <div className="mb-2 block">
              <Label htmlFor="text1" className="!text-amber-50">
                UserName
              </Label>
            </div>
            <TextInput
              onChange={(e) =>
                setUserDetails({ ...userDetails, username: e.target.value })
              }
              id="text1"
              type="text"
              placeholder="Username"
              required
            />
          </div>
        )}
        <div>
          <div className="mb-2 block">
            <Label htmlFor="email1" className="!text-amber-50">
              Your email
            </Label>
          </div>
          <TextInput
            onChange={(e) =>
              setUserDetails({ ...userDetails, email: e.target.value })
            }
            id="email1"
            type="email"
            placeholder="name@gmail.com"
            required
          />
        </div>
        <div>
          <div className="mb-2 block">
            <Label className="!text-amber-50" htmlFor="password1">
              Your password
            </Label>
          </div>
          <TextInput
            onChange={(e) =>
              setUserDetails({ ...userDetails, password: e.target.value })
            }
            id="password1"
            type="password"
            required
          />
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="remember" />
          <Label htmlFor="remember" className="!text-amber-50">
            Remember me
          </Label>
        </div>
        {register ? (
          <Button
            onClick={handleRegister}
            className="bg-amber-50 hover:bg-amber-600"
          >
            Register
          </Button>
        ) : (
          <Button
            onClick={handleLogin}
            className="bg-amber-50  hover:bg-amber-600"
          >
            {" "}
            Login
          </Button>
        )}
        <div>
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              console.log(credentialResponse);
              handleGoogleLogin(credentialResponse);
            }}
            onError={() => {
              console.log("Login Failed");
            }}
          />
          ;
          {register ? (
            <span className="!text-amber-50">
              Already a user?{" "}
              <Link to={"/login"} className="!text-amber-50">
                Login here...
              </Link>
            </span>
          ) : (
            <span className="!text-amber-50">
              New to here?{" "}
              <Link to={"/register"} className="!text-amber-50">
                Register here...
              </Link>
            </span>
          )}
        </div>
      </form>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </div>
  );
}

export default Auth;
