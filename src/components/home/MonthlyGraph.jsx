import { useMemo } from "react";
import dayjs from "dayjs";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function MonthlyGraph({ title, data = [] }) {
  const chartData = useMemo(() => {
    const monthNow = dayjs().format("MMM YYYY");
    const filtered = data.filter(
      (b) => dayjs(b.date, "MMM D, YYYY", true).format("MMM YYYY") === monthNow // ← strict parsing true
    );

    const totalCapital = filtered.reduce(
      (sum, b) => sum + Number(b.capital || 0),
      0
    );
    const totalGross = filtered.reduce(
      (sum, b) => sum + Number(b.sPrice || 0),
      0
    );
    const totalNet = Number((totalGross * 0.8).toFixed(2));
    const totalProfit = Number((totalNet - totalCapital).toFixed(2));

    return [
      { name: "Capital", value: totalCapital },
      { name: "Gross", value: totalGross },
      { name: "Net", value: totalNet },
      { name: "Profit", value: totalProfit },
    ];
  }, [data]);

  const formatPeso = (n) =>
    `₱${Number(n || 0).toLocaleString("en-PH", { minimumFractionDigits: 2 })}`;

  return (
    <section className="bg-cardBg border border-borderLight rounded-2xl shadow-lg p-6 h-[300px] w-full">
      <h2 className="text-xl font-bold text-blueDark mb-4 text-center">
        {title}
      </h2>

      <ResponsiveContainer
        width="100%"
        height={260}
        minHeight={260}
        overflow="visible"
      >
        <BarChart data={chartData} barSize={55}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" height={70} tick={{ dy: 10 }} />

          <YAxis tickFormatter={formatPeso} />
          <Tooltip formatter={(v) => formatPeso(v)} />
          <Bar dataKey="value" radius={[12, 12, 0, 0]} fill="#1b76D1" />
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
}
