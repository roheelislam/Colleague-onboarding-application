import React, { useEffect, useState } from "react";
import { LuClipboardList } from "react-icons/lu";
import ProfileImg from "../assets/profile.png";

const Profile = () => {
  const [user, setuser] = useState(null);

  // Fetch profile info when page load
  useEffect(() => {
    const data = localStorage.getItem("user");
    const user = JSON.parse(data);
    setuser(user);
  }, []);

  return (
    <div className="p-4">
      <div className="text-white text-center border-b-2 border-black text-2xl font-bold mb-4">
        Profile
      </div>
      {user && (
        <div className="flex justify-center gap-4 ">
          <div className="bg-white flex flex-col items-center gap-3 w-[400px] shadow-[1px_3px_5px_#00000050] text-xl rounded-xl p-4">
            <img src={ProfileImg} className="h-[100px]" alt="" />
            <div className="font-bold text-lg">{user?.name}</div>
            {/* <div>{user.role}</div> */}

            <div className="text-sm w-full flex flex-col gap-3">
              <div className="grid grid-cols-2">
                <div className=" font-semibold ">UserId</div>
                <div className="">{user._id.slice(0, 10)}</div>
              </div>

              <div className="grid grid-cols-2">
                <div className="  font-semibold ">Email</div>
                <div className="">{user.email}</div>
              </div>
              <div className="grid grid-cols-2">
                <div className="  font-semibold ">Role</div>
                <div className="">{user.role}</div>
              </div>
              <div className="grid grid-cols-2">
                <div className="  font-semibold ">Experience</div>
                <div className="">{user.experience}</div>
              </div>
              <div className="grid grid-cols-2">
                <div className="  font-semibold ">Phone</div>
                <div className="">{user?.phone}</div>
              </div>
              <div className="grid grid-cols-2">
                <div className="  font-semibold ">Location</div>
                <div className="">{user.location}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
