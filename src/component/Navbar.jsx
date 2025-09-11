import { React, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { assets } from "../assets/assets.js";

import { useClerk, UserButton, useUser, useAuth } from "@clerk/clerk-react";

function Navbar() {
  const navigate = useNavigate();
  const { user } = useUser();
  const { openSignIn } = useClerk();
  const { isSignedIn, getToken } = useAuth();

  useEffect(() => {
    const fetchToken = async () => {
      try {
        if (isSignedIn) {
          if (!user) {
            return;
          }
          console.log("api", user);

          const token = await getToken();

          console.log("👉 Token after login:", token);

          const res = await fetch("http://localhost:8000/api/v1/user/user", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`, // send token in header
              "Content-Type": "application/json",
            },

            body: JSON.stringify({
              clerkId: user.id, // Clerk se unique ID
              fullName: user.fullName, // Name
              email: user.primaryEmailAddress.emailAddress, // Email
              image: user.imageUrl, // Profile pic
            }),
          });

          const data = await res.json();
          console.log("userRagister", data);
        }
      } catch (err) {
        console.log("Error saving user:", err);
      }
    };
    fetchToken();
  }, [isSignedIn]);

  // const callProtected = async () => {
  //   try {
  //     const token = await getToken();
  //     console.log("hitoken", token);

  // const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/protected`, {
  // method: 'GET',
  // headers: { Authorization: `Bearer ${token}` },
  // })
  // const data = await res.json()
  // alert(`Protected OK! userId: ${data.userId}`)
  //   } catch (e) {
  //     console.error(e);
  //     alert("Protected call failed. See console.");
  //   }
  // };

  return (
    <div className="fixed z-5 w-full  backdrop-blur-2xl  flex justify-between items-center py-3 px-4  sm:px-20 xl:px-32 cursor-pointer">
      <img
        src={assets.logo}
        alt="logo"
        className="w-32 sm:w-44"
        onClick={() => {
          navigate("/");
        }}
      />

      {user ? (
        <UserButton />
      ) : (
        <button
          onClick={() => {
            openSignIn();
          }}
          className="flex items-center gap-2 rounded-full 
        text-sm cursor pointer bg-primary text-white px-10 py-2.5 cursor-pointer"
        >
          Get started <FaArrowRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export default Navbar;
