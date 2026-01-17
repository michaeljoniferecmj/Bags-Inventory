import { useMemo } from "react";
import dayjs from "dayjs";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function YearlyGraph({ title, data = [] }) {
  const chartData = useMemo(() => {
    const yearNow = dayjs().format("YYYY");
    const filtered = data.filter(
      (b) => dayjs(b.date, "MMM D, YYYY", true).format("YYYY") === yearNow // ← strict mode
    );

    const months = Array.from({ length: 12 }, (_, i) =>
      dayjs().month(i).format("MMM")
    );

    return months.map((m) => {
      const monthItems = filtered.filter(
        (b) => dayjs(b.date, "MMM D, YYYY", true).format("MMM") === m // ← strict mode
      );

      const totalCapital = monthItems.reduce(
        (sum, b) => sum + Number(b.capital || 0),
        0
      );
      const totalGross = monthItems.reduce(
        (sum, b) => sum + Number(b.sPrice || 0),
        0
      );
      const totalNet = Number((totalGross * 0.8).toFixed(2));
      const totalProfit = Number((totalNet - totalCapital).toFixed(2));

      return {
        month: m,
        Capital: totalCapital,
        Gross: totalGross,
        Net: totalNet,
        Profit: totalProfit,
      };
    });
  }, [data]);

  const formatPeso = (n) =>
    `₱${Number(n || 0).toLocaleString("en-PH", { minimumFractionDigits: 2 })}`;

  return (
    <section className="bg-cardBg border border-borderLight rounded-2xl shadow-lg p-6 h-[300px] w-full">
      <h2 className="text-xl font-bold text-blueDark mb-4 text-center">
        {title}
      </h2>

      <div className="w-full h-full min-h-[260px]">
        {chartData && chartData.length > 0 && (
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" angle={-40} textAnchor="end" height={60} />
              <YAxis tickFormatter={formatPeso} />
              <Tooltip formatter={(v) => formatPeso(v)} />

              <Line
                type="monotone"
                dataKey="Profit"
                stroke="#1b76D1"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
