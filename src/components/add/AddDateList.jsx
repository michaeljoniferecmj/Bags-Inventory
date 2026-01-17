import React from "react";
import dayjs from "dayjs";

export default function AddDateList({ bags = [], onSelectDate, selectedDate }) {
  const uniqueDates = [...new Set(bags.map((b) => b.date))].sort(
    (a, b) => dayjs(b).valueOf() - dayjs(a).valueOf() // ← parse YYYY-MM-DD ✔
  );

  return (
    <div className="flex flex-col">
      <h2 className="text-xl font-bold text-blueDark mb-3 text-center">
        Added Dates
      </h2>

      <ul className="space-y-2">
        {uniqueDates.map((date) => (
          <li key={date}>
            <button
              onClick={() => onSelectDate(date)} // still sends YYYY-MM-DD ✔
              className={`w-full border rounded-xl py-2 text-sm font-semibold transition ${
                selectedDate === date
                  ? "bg-bluePrimary text-white"
                  : "bg-white text-bluePrimary hover:bg-blue-50"
              }`}
            >
              {dayjs(date).format("MMM D, YYYY")} {/* ← formatted for UI ✔ */}
            </button>
          </li>
        ))}

        {uniqueDates.length === 0 && (
          <p className="text-center text-sm opacity-60">No dates available</p>
        )}
      </ul>
    </div>
  );
}
