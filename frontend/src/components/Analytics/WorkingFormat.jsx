import React from "react";
import { Cell, Label, Pie, PieChart } from "recharts";

import { LuCalendarCheck } from "react-icons/lu";

// const data = [
//   { name: "Office", value: 200 }, // Replace with your actual data
//   { name: "Remote", value: 40 },
// ];

const COLORS = ["#06a039", "#FF5733", "#FF8800"]; // Specify colors for each category

const WorkingFormat = ({ attendance }) => {
  const getTotalSum = () => {
    return attendance.reduce((acc, entry) => acc + entry.value, 0);
  };

  const totalSum = getTotalSum();

  return (
    <div className="calls-summary-container rounded-lg h-[400px] w-[400px] bg-white">
      <div className="calls-summary-wrapper w-[280px]">
        <div>
          <h4
            style={{ textAlign: "center" }}
            className="font-bold flex gap-2 items-center  "
          >
            <LuCalendarCheck /> Attendance
          </h4>
        </div>
        <div>
          <PieChart width={220} height={220} className="calls-piechart">
            <Pie
              data={attendance}
              cx={105}
              cy={105}
              strokeLinecap="flat"
              innerRadius={90}
              outerRadius={100}
              startAngle={0}
              endAngle={360}
              dataKey="value"
            >
              {attendance.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index]}
                  stroke={COLORS[index]}
                  strokeWidth={2}
                />
              ))}

              <Label
                value={totalSum}
                position="center"
                fill="#000"
                fontSize={24}
                fontWeight="bold"
              />
            </Pie>
          </PieChart>
        </div>
        {/* Calls Summary*/}
        <div className="calls-labels-container">
          {attendance.map((entry, index) => {
            return (
              <div
                key={index}
                className="call-label"
                style={{ color: COLORS[index] }}
              >
                <h4 className="text-md">
                  {((entry.value / totalSum) * 100).toFixed(1)}%
                </h4>
                <h6>{entry.name}</h6>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WorkingFormat;
