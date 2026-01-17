import { supabase } from "../../lib/supabase";

export default function PaymentActions({ payment, onEdit, onDelete }) {
  async function deletePayment() {
    const paymentId = Number(payment.id); // ← convert to int8 ✔

    const { error } = await supabase
      .from("payments")
      .delete()
      .eq("id", paymentId);

    if (error) {
      console.error("Delete error:", error);
      alert("Failed to delete payment.");
      return;
    }

    alert("Payment deleted successfully!");
    onDelete(paymentId);
  }

  return (
    <div className="flex justify-center gap-3">
      <button
        onClick={onEdit}
        className="border border-bluePrimary text-bluePrimary px-3 py-1 rounded-lg hover:bg-blue-50 text-xs"
      >
        Edit
      </button>

      <button
        onClick={deletePayment}
        className="border border-red-400 text-red-500 px-3 py-1 rounded-lg hover:bg-red-50 text-xs"
      >
        Delete
      </button>
    </div>
  );
}
