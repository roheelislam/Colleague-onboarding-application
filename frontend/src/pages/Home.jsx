import { useEffect, useState } from "react";
import { IoMdLogOut } from "react-icons/io";
import { IoHome } from "react-icons/io5";
import { FaUserAlt } from "react-icons/fa";
import { FaUsersRectangle } from "react-icons/fa6";
import Logo from "../assets/logo1.png";
import Welcome from "../components/Welcome";
import Profile from "../components/Profile";
import { useNavigate } from "react-router-dom";
import Onboarding from "../components/Onboarding/Onboarding";
import { CgLoadbarDoc } from "react-icons/cg";
import React from "react";

import Analytics from "../components/Analytics";

import Acronyms from "../components/Acronyms/Acronyms";
import { BsGraphUpArrow } from "react-icons/bs";

const Home = () => {
  const [menu, setmenu] = useState(0);

  const navigate = useNavigate();

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    const data = localStorage.getItem("user");

    const user = JSON.parse(data);

    if (!user) {
      navigate("/login"); // If user is already logged in, redirect to home page
    }
  }, [navigate]);

  return (
    <div className="h-screen w-screen flex">
      <div className="w-[10%] border-r flex flex-col justify-between items-start bg-[#045634] ">
        <div className="w-full flex flex-col gap-4">
          <div className="p-1 flex items-center gap-2 text-green-700 text-xl w-full bg-[#044027] font-bold">
            <img src={Logo} className="h-[50px] " alt="" />
            <span className="text-white text-xs">Colleague Onboarding</span>
          </div>

          <div className="flex flex-col font-bold text-sm  text-white">
            <button
              className={`flex gap-2 items-center text-white p-3  ${
                menu === 0 ? " bg-[#044027]" : "hover:bg-[#054b2e]"
              } `}
              onClick={() => setmenu(0)}
            >
              {" "}
              <IoHome className="text-white text-lg" />
              Home{" "}
            </button>

            <button
              className={`flex gap-2 items-center text-white p-3  ${
                menu === 1 ? " bg-[#044027]" : "hover:bg-[#054b2e]"
              } `}
              onClick={() => setmenu(1)}
            >
              <FaUsersRectangle className="text-white text-lg" />
              Onboarding
            </button>
            <button
              className={`flex gap-2 items-center text-white p-3  ${
                menu === 2 ? " bg-[#044027]" : "hover:bg-[#054b2e]"
              } `}
              onClick={() => setmenu(2)}
            >
              <BsGraphUpArrow className="text-white text-lg" />
              Analytics
            </button>
            <button
              className={`flex gap-2 items-center text-white p-3  ${
                menu === 3 ? " bg-[#044027]" : "hover:bg-[#054b2e]"
              } `}
              onClick={() => setmenu(3)}
            >
              <CgLoadbarDoc className="text-white text-lg" />
              Acronyms
            </button>
            <button
              className={`flex gap-2 items-center text-white p-3  ${
                menu === 4 ? " bg-[#044027]" : " hover:bg-[#054b2e]"
              } `}
              onClick={() => setmenu(4)}
            >
              {" "}
              <FaUserAlt className="text-white text-md" />
              Profile{" "}
            </button>
          </div>
        </div>
        <div className="flex justify-center w-full">
          <button
            className="flex gap-2 items-center justify-center bg-green-700 w-80 p-2 mb-4 text-white font-bold rounded-lg hover:bg-[#054b2e]"
            onClick={() => handleLogout()}
          >
            Log Out <IoMdLogOut />
          </button>
        </div>
      </div>
      <div className=" h-full w-[90%] overflow-y-auto relative bg-[#191919]">
        {menu === 0 && <Welcome />}
        {menu === 1 && <Onboarding />}
        {menu === 2 && <Analytics />}
        {menu === 3 && <Acronyms />}
        {menu === 4 && <Profile />}
      </div>
    </div>
  );
};

export default Home;
