import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase.js";
import PaymentInputCard from "../components/payments/PaymentInputCard";
import PaymentSummaryCard from "../components/payments/PaymentSummaryCard";
import PaymentTable from "../components/payments/PaymentTable";
import Navbar from "../components/add/Navbar";

export default function Payments() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    async function loadPayments() {
      const { data, error } = await supabase
        .from("payments")
        .select("*")
        .order("id", { ascending: false });

      if (!error) setPayments(data || []);
    }
    loadPayments();
  }, []);

  async function handleDelete(id) {
    const { error } = await supabase.from("payments").delete().eq("id", id);
    if (error) return;
    setPayments((prev) => prev.filter((p) => p.id !== id));
  }

  async function handleEdit(id, editData) {
    const { error } = await supabase
      .from("payments")
      .update({
        amount: Number(editData.amount),
        payment_date: editData.payment_date,
        attachment_url: editData.attachment_url,
      })
      .eq("id", id);

    if (!error) {
      setPayments((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...editData } : p))
      );
    }
    return !error;
  }

  function handleNewSubmit(payment) {
    setPayments((prev) => [payment, ...prev]);
  }

  return (
    <div className="min-h-screen bg-softBg flex flex-col">
      <Navbar />

      <div className="w-full max-w-[1700px] mx-auto px-10 flex flex-1">
        <main className="w-full grid grid-cols-[35%_65%] gap-10 mt-6">
          <aside className="space-y-8">
            <PaymentInputCard onSubmit={handleNewSubmit} />
            <PaymentSummaryCard payments={payments} />
          </aside>

          <div className="flex flex-col">
            <PaymentTable
              payments={payments}
              setPayments={setPayments}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </main>
      </div>

      <footer className="text-center pb-6 text-xs text-textDark opacity-60">
        © 2026 Bags Emporium Inventory System
      </footer>
    </div>
  );
}
