import { useState } from "react";
import { supabase } from "../../lib/supabase";
import PaymentActions from "./PaymentActions";

export default function PaymentRow({
  payment,
  index,
  setPayments,
  onEdit,
  onDelete,
}) {
  const [isEditing, setIsEditing] = useState(false);

  const [editData, setEditData] = useState({
    payment_date: payment.payment_date,
    amount: payment.amount,
    attachment_url: payment.attachment_url || "",
  });

  const formatPeso = (n) =>
    `₱${Number(n || 0).toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  async function handleAttachmentUpload(e) {
    const file = e.target.files[0];
    if (!file) return false;

    const fileName = `payment-${payment.id}-${Date.now()}-${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from("payment_attachments")
      .upload(fileName, file);

    if (uploadError) {
      console.error("Upload error:", uploadError);
      alert("Failed to upload file.");
      return false;
    }

    const { data } = supabase.storage
      .from("payment_attachments")
      .getPublicUrl(fileName);

    setEditData((prev) => ({ ...prev, attachment_url: data.publicUrl }));
    return true;
  }

  async function saveEdit() {
    const updated = { ...editData, amount: Number(editData.amount) };

    const ok = await onEdit(payment.id, updated);
    if (!ok) {
      alert("Update failed.");
      return false;
    }

    setPayments((prev) =>
      prev.map((p) => (p.id === payment.id ? { ...p, ...updated } : p))
    );

    alert("Updated!");
    setIsEditing(false);
    return true;
  }

  // ✅ FIX ONLY HERE — persistent delete
  async function deletePayment() {
    const paymentId = Number(payment.id); // ← FIX: force convert to number

    const { error } = await supabase
      .from("payments")
      .delete()
      .eq("id", paymentId);

    if (error) {
      console.error("Delete error:", error.message);
      alert("Failed to delete payment.");
      return false;
    }

    setPayments((prev) => prev.filter((p) => p.id !== payment.id));
    return true;
  }

  return (
    <>
      <div className="bg-white border border-borderLight rounded-xl p-3 grid grid-cols-[60px_140px_1fr_120px_120px] gap-6 text-center text-sm items-center shadow-sm">
        <div className="font-bold">{index + 1}</div>
        <div>{payment.payment_date}</div>
        <div>{formatPeso(payment.amount)}</div>
        <div className="truncate">
          {payment.attachment_url ? (
            <button
              onClick={() => window.open(payment.attachment_url, "_blank")}
              className="text-bluePrimary underline hover:opacity-80 text-xs"
            >
              View File
            </button>
          ) : (
            "----"
          )}
        </div>

        {/* ✅ FIX ONLY HERE — wire delete to our new function */}
        <PaymentActions
          payment={payment}
          onEdit={() => setIsEditing(true)}
          onDelete={deletePayment}
        />
      </div>

      {isEditing && (
        <div className="mt-4 flex justify-center w-full">
          <div className="bg-cardBg border border-borderLight rounded-2xl shadow-xl p-5 w-full max-w-[380px] flex flex-col gap-4 animate-fadeIn">
            <div className="text-center">
              <h3 className="text-lg font-bold text-blueDark">Edit Payment</h3>
              <p className="text-[11px] opacity-60 text-textDark">
                Update the details below
              </p>
            </div>

            <div className="flex flex-col items-center">
              <label className="text-xs font-semibold text-blueDark mb-1">
                Payment Date
              </label>
              <input
                type="date"
                value={editData.payment_date}
                onChange={(e) =>
                  setEditData((prev) => ({
                    ...prev,
                    payment_date: e.target.value,
                  }))
                }
                className="bg-white text-sm border border-borderLight rounded-xl px-3 py-2 w-[200px] text-center focus:ring-2 focus:ring-bluePrimary outline-none"
              />
            </div>

            <div className="flex flex-col items-center">
              <label className="text-xs font-semibold text-blueDark mb-1">
                Amount (PHP)
              </label>
              <input
                type="number"
                value={editData.amount}
                onChange={(e) =>
                  setEditData((prev) => ({ ...prev, amount: e.target.value }))
                }
                className="bg-white text-sm border border-borderLight rounded-xl px-3 py-2 w-[150px] text-center focus:ring-2 focus:ring-bluePrimary outline-none"
              />
            </div>

            <div className="flex flex-col items-center">
              <label className="text-xs font-semibold text-blueDark mb-1">
                Attachment
              </label>
              <div className="text-[11px] opacity-60 mb-2 text-textDark">
                {payment.attachment_url
                  ? "Current: View File"
                  : "No file attached"}
              </div>

              <label className="bg-white border border-borderLight px-4 py-2 rounded-xl text-xs font-medium cursor-pointer hover:shadow-md hover:border-bluePrimary transition-all">
                Upload New Attachment
                <input
                  type="file"
                  onChange={handleAttachmentUpload}
                  className="hidden"
                  accept="image/*,.pdf"
                />
              </label>
            </div>

            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={saveEdit}
                className="bg-bluePrimary text-white px-5 py-2 rounded-xl text-xs font-semibold shadow-md hover:opacity-90 transition"
              >
                Save Changes
              </button>

              <button
                onClick={() => setIsEditing(false)}
                className="bg-white border border-borderLight text-textDark px-5 py-2 rounded-xl text-xs hover:bg-gray-50 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
