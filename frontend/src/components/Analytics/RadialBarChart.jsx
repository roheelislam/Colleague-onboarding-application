import React, { useState, useEffect } from "react";
import ApexCharts from "apexcharts";

const RadialBarChart = ({ labels, series, colors }) => {
  const options = {
    chart: {
      height: 350,
      type: "radialBar",
    },
    plotOptions: {
      radialBar: {
        dataLabels: {
          name: {
            fontSize: "22px",
          },
          value: {
            fontSize: "16px",
          },
          total: {
            show: true,
            label: "Overall ",
            formatter: function (w) {
              return `${(
                (series.reduce((a, b) => a + b, 0) / 300) *
                100
              ).toFixed(1)}%`; // Example: Sum of the series
              // return "100%"; // Example: Sum of the series
            },
          },
        },
      },
    },
    labels: labels,
    colors: colors,
  };

  useEffect(() => {
    const chart = new ApexCharts(document.querySelector("#chart"), {
      series,
      ...options,
    });
    chart.render();

    return () => {
      chart.destroy();
    };
  }, [series, labels]); // Re-run when series or labels change

  return <div id="chart"></div>;
};

export default RadialBarChart;
