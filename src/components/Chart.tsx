"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";

const ApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const Chart = ({ dividendHistoryAll, selectedStock }: any) => {
  const selectedData = dividendHistoryAll.find(
    (item: any) => item.stock === selectedStock
  )?.data;

  const labels = selectedData?.map((item: any) => item?.[0]);

  const dividendYields = selectedData?.map((item: any) => {
    if (!item?.[1]) return null;
    const clean = item[1].replace("%", "").trim().replace(",", ".");
    return parseFloat(clean);
  });

  const chartOptions = useMemo(
    () => ({
      chart: { type: "line", zoom: { enabled: false } },
      stroke: { curve: "smooth", width: 2, colors: ["#1c398e"] },
      markers: {
        size: 4,
        colors: ["#1c398e"],
        strokeColors: "#fff",
        strokeWidth: 2,
      },
      xaxis: { categories: labels, title: { text: "Tarih" } },
      yaxis: {
        title: { text: "Temettü Verimi (%)" },
        labels: { formatter: (val: number) => val.toFixed(2) + " %" },
      },
      tooltip: { y: { formatter: (val: number) => val.toFixed(2) + " %" } },
      title: { text: "Temettü Verimi Grafiği", align: "center" },
    }),
    [labels]
  );

  const series = useMemo(
    () => [{ name: "Temettü Verimi", data: dividendYields }],
    [dividendYields]
  );

  return (
    <ApexChart
      options={chartOptions}
      series={series}
      type="line"
      height={400}
    />
  );
};

export default Chart;
