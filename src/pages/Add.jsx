import Navbar from "../components/add/Navbar";
import AddForm from "../components/add/AddForm";
import AddSummary from "../components/add/AddSummary";
import AddTable from "../components/add/AddTable";
import AddDateList from "../components/add/AddDateList";
import ExportByDatePDF from "../components/add/ExportByDatePDF";

import { useState, useEffect } from "react";
import dayjs from "dayjs";
import { useBags } from "../context/BagContext";
import { supabase } from "../lib/supabase";

export default function Add() {
  const { bags, setBags, addBag, removeBag } = useBags();
  const [selectedDate, setSelectedDate] = useState(null);

  // ✔ Load database bags into context when app starts
  useEffect(() => {
    async function loadInventory() {
      const { data, error } = await supabase.from("bags_inventory").select("*");
      if (error) {
        console.error("Supabase fetch error:", error);
        return;
      }
      if (data) {
        setBags(
          data.map((b) => ({
            ...b,
            sPrice: b.sPrice, // ← create the camelCase version for UI only ✔
          }))
        ); // hydrate React context from DB ✔
      }
    }
    loadInventory();
  }, []);

  // ✔ Save to database when adding a bag
  async function handleAddBag(newBag) {
    const bagWithComputed = {
      ...newBag,
      id: crypto.randomUUID(),
      date: dayjs().format("YYYY-MM-DD"), // stable DB format ✔

      after20: (Number(newBag.sPrice) * 0.8).toFixed(2),
      profit: (Number(newBag.sPrice) * 0.8 - Number(newBag.capital)).toFixed(2),
    };

    addBag(bagWithComputed);

    const { error } = await supabase.from("bags_inventory").insert([
      {
        id: bagWithComputed.id,
        date: bagWithComputed.date,
        brand: bagWithComputed.brand,
        color: bagWithComputed.color,
        capital: bagWithComputed.capital,
        sPrice: bagWithComputed.sPrice, // ← FIX ✔ correct reference
        after20: bagWithComputed.after20,
        profit: bagWithComputed.profit,
      },
    ]);

    if (error) console.error(error);
  }

  // ✔ Delete from database when deleting a bag
  async function handleDeleteBag(id) {
    removeBag(id); // UI delete stays ✔

    const { error } = await supabase
      .from("bags_inventory")
      .delete()
      .eq("id", id);
    if (error) {
      console.error("Supabase delete error:", error);
    }
  }

  function filterByDate(date) {
    setSelectedDate(date);
  }

  const filteredBags = selectedDate
    ? bags.filter((b) => b.date === selectedDate)
    : bags;

  const sortedBags = [...filteredBags].sort(
    (a, b) => dayjs(b.date).valueOf() - dayjs(a.date).valueOf() // newest first ✔
  );

  return (
    <div className="min-h-screen bg-softBg flex flex-col">
      <Navbar />

      <div className="w-full max-w-[1700px] mx-auto px-8">
        <main className="grid grid-cols-1 lg:grid-cols-[30%_70%] gap-6 mt-4">
          {/* LEFT COLUMN → SUMMARY + ADDED DATES */}
          <div className="flex flex-col gap-6">
            <section className="bg-cardBg border border-borderLight rounded-2xl shadow-sm p-6 h-[260px] w-full">
              <AddSummary
                totalCapital={bags.reduce(
                  (sum, b) => sum + Number(b.capital || 0),
                  0
                )}
                totalGross={bags.reduce(
                  (sum, b) => sum + Number(b.sPrice || 0),
                  0
                )}
                totalNet={bags.reduce(
                  (sum, b) => sum + Number(b.after20 || 0),
                  0
                )}
                totalProfit={bags.reduce(
                  (sum, b) =>
                    sum +
                    (Number(b.sPrice || 0) * 0.8 - Number(b.capital || 0)),
                  0
                )}
              />
            </section>

            <section className="bg-cardBg border border-borderLight rounded-2xl shadow-sm p-6 h-auto w-full">
              <AddDateList
                bags={bags}
                onSelectDate={filterByDate}
                selectedDate={selectedDate}
              />

              <div className="flex justify-center items-center gap-3 mt-4">
                <button
                  onClick={() => setSelectedDate(null)}
                  className="bg-white text-bluePrimary font-semibold px-5 py-2 rounded-2xl border border-bluePrimary shadow h-[45px] flex items-center justify-center"
                >
                  View All
                </button>
                <ExportByDatePDF selectedDate={selectedDate} />{" "}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN → FORM + TABLE */}
          <div className="flex flex-col gap-6">
            <section className="bg-cardBg border border-borderLight rounded-2xl shadow-sm p-6 h-[260px] w-full">
              <AddForm onAdd={handleAddBag} />
            </section>

            <section className="bg-cardBg border border-borderLight rounded-2xl shadow-sm p-6 w-full">
              <AddTable
                bags={sortedBags}
                setBags={setBags}
                deleteBag={handleDeleteBag}
              />
            </section>
          </div>
        </main>
      </div>

      <footer className="mt-auto text-center pb-5 text-xs opacity-60">
        © 2026 Bags Emporium Inventory System
      </footer>
    </div>
  );
}
