import { useState, useRef } from "react";
import dayjs from "dayjs";
import { supabase } from "../../lib/supabase";

export default function PaymentInputCard({ onSubmit }) {
  const [amount, setAmount] = useState("");
  const [file, setFile] = useState(null);
  const fileRef = useRef(null);

  function handleDrop(e) {
    e.preventDefault();
    const dropped = e.dataTransfer.files[0];
    if (dropped) setFile(dropped);
  }

  function handleDragOver(e) {
    e.preventDefault();
  }

  function handleFileChange(e) {
    if (e.target.files[0]) setFile(e.target.files[0]);
  }

  function openFilePicker() {
    fileRef.current.click();
  }

  async function submitPayment() {
    const paymentId = Number(amount);

    if (!amount || paymentId <= 0 || isNaN(paymentId)) {
      alert("Please enter a valid amount.");
      return;
    }

    const paymentDate = dayjs().format("YYYY-MM-DD"); // stable DB format ✔
    let attachmentURL = null;

    if (file) {
      const fileName = `${Date.now()}-${file.name}`;
      const { error } = await supabase.storage
        .from("payment-attachments")
        .upload(fileName, file);

      if (error) {
        console.error("Upload error:", error);
        alert("File upload failed.");
        return;
      }

      const { data: urlData } = supabase.storage
        .from("payment-attachments")
        .getPublicUrl(fileName);

      attachmentURL = urlData.publicUrl;
    }

    const { error: dbError } = await supabase.from("payments").insert({
      payment_date: paymentDate, // column is `payment_date` ✔
      amount: Number(amount),
      attachment_url: attachmentURL,
    });

    if (dbError) {
      console.error("DB insert error:", dbError);
      alert("Payment save failed.");
      return;
    }

    alert("Payment submitted successfully!");

    const payload = {
      id: paymentId, // only used for UI callback, not inserted manually in DB ✔
      payment_date: paymentDate,
      amount: Number(amount),
      attachment_url: attachmentURL,
    };

    console.log("Saved payment:", payload);

    if (onSubmit) onSubmit(payload);

    setAmount("");
    setFile(null);
  }

  return (
    <div className="bg-cardBg border border-borderLight rounded-2xl shadow-lg p-6 w-full max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-blueDark mb-5 text-center">
        Add Payment
      </h2>

      <div className="space-y-4">
        <div className="bg-white border border-borderLight rounded-xl p-3">
          <label className="block text-xs font-semibold text-blueDark mb-1">
            Payment Date
          </label>
          <input
            disabled
            value={dayjs().format("MMM D, YYYY")}
            className="w-full text-center text-sm bg-gray-50 border border-borderLight rounded-lg p-2 opacity-80 cursor-not-allowed"
          />
        </div>

        <div className="bg-white border border-borderLight rounded-xl p-3">
          <label className="block text-xs font-semibold text-blueDark mb-1">
            Amount Sent (PHP)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full text-center text-sm border border-borderLight rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-bluePrimary"
          />
        </div>

        <div className="bg-white border border-borderLight rounded-xl p-3">
          <label className="block text-xs font-semibold text-blueDark mb-2">
            Upload Attachment
          </label>

          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-borderLight rounded-xl p-4 text-center text-xs opacity-70 cursor-pointer"
          >
            <p>Drag & drop image or PDF here</p>
            <p className="mt-1">or</p>

            <button
              onClick={openFilePicker}
              className="mt-2 border border-bluePrimary text-bluePrimary px-4 py-1 rounded-lg hover:bg-blue-50"
            >
              Choose File
            </button>

            <input
              ref={fileRef}
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {file && (
            <p className="text-center text-blueDark text-xs mt-2 font-medium">
              Selected: {file.name}
            </p>
          )}
        </div>

        <button
          onClick={submitPayment}
          className="w-full bg-white border border-bluePrimary text-bluePrimary py-2 rounded-xl font-semibold hover:bg-blue-50 text-sm transition"
        >
          Submit Payment
        </button>
      </div>
    </div>
  );
}
