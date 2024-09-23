import React, { useEffect, useState } from "react";
import RadialBarChart from "./Analytics/RadialBarChart";
import WorkingFormat from "./Analytics/WorkingFormat";
import axios from "axios";
import { LuClipboardList } from "react-icons/lu";
import { LuCalendarCheck } from "react-icons/lu";

import { TbProgressCheck } from "react-icons/tb";

const Analytics = () => {
  const [profile, setprofile] = useState(null);
  const [attendance, setattendance] = useState(null);
  const [skills, setskills] = useState(null);

  const COLORS = ["#06a039", "#FF5733", "#FF8800"];

  const handleFetchDataDB = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const { data } = await axios.post("/api/analytics/fetch", {
        userId: user._id,
      });

      if (data?.status) {
        const analytics = data?.analytics;

        setprofile(analytics?.profile);
        setattendance(analytics?.attendance);
      }
      return [];
    } catch (error) {
      console.log(error);
      return [];
    }
  };

  useEffect(() => {
    handleFetchDataDB();
  }, []);

  const [user, setuser] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("user");
    const user = JSON.parse(data);

    setskills(user.skills);
  }, []);

  return (
    <div className="p-8 h-screen  ">
      <div className="border-b-2 text-center border-black text-2xl text-white font-bold mb-4">
        Insight Analytics
      </div>
      <div className="flex gap-4  items-center">
        {profile && (
          <div className="bg-white flex flex-col justify-center items-center h-[400px] w-[400px] p-4 rounded-lg shadow-[0_0_5px_#00000070]">
            <h1 className="text-2xl text-center font-bold flex items-center gap-1">
              {" "}
              <TbProgressCheck />
              Overall Status
            </h1>
            <div className="w-fit">
              <RadialBarChart
                labels={profile.map((obj) => obj.name)}
                series={profile.map((obj) => obj.value)}
                colors={COLORS}
              />
            </div>

            <div className="flex justify-center gap-3 text-sm">
              {profile &&
                profile.map((obj, i) => {
                  return (
                    <div key={i} className="flex gap-2 items-center">
                      <div
                        style={{ backgroundColor: COLORS[i] }}
                        className={`h-4 w-4 rounded-full`}
                      ></div>
                      <div>{obj.name}</div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {skills && (
          <div className="bg-white shadow-0_0_5px_00000070 rounded-lg flex flex-col justify-between items-center p-4  h-[400px] w-[500px]">
            <div className="text-2xl font-bold mt-3 flex items-center gap-2">
              <LuClipboardList /> Skill Set
            </div>
            <div className=" flex flex-col gap-8">
              {skills.map((skill, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center gap-4"
                >
                  <div className="w-max">{skill.name}</div>
                  <div className="w-[300px] bg-slate-200 p-1 rounded-full relative overflow-hidden">
                    <div
                      style={{ width: `${skill.value}0%` }}
                      className={`bg-orange-500 p-1 absolute top-0 left-0`}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div></div>
          </div>
        )}

        {attendance && <WorkingFormat attendance={attendance} />}
      </div>
    </div>
  );
};

export default Analytics;
